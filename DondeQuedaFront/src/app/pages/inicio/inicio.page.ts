import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { Business } from '../../core/models/business.model';
import { Category } from '../../core/models/category.model';
import { BusinessService } from '../../core/services/business.service';
import { CategoryService } from '../../core/services/category.service';
import { AuthService } from '../../core/services/auth.service';
import { BusinessCardComponent } from '../../shared/business-card/business-card.component';
import { CategoryTileComponent } from '../../shared/category-tile/category-tile.component';
import { FeaturedBusinessComponent } from '../../shared/featured-business/featured-business.component';

/** Pantalla de inicio: accesos rápidos, favoritos y negocios cercanos. */
@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [
    RouterLink,
    BusinessCardComponent,
    CategoryTileComponent,
    FeaturedBusinessComponent,
  ],
})
export class InicioPage {
  private readonly categoryService = inject(CategoryService);
  private readonly businessService = inject(BusinessService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly user = this.auth.user;
  readonly categories = signal<Category[]>([]);
  readonly featured = signal<Business[]>([]);
  readonly nearby = signal<Business[]>([]);
  readonly loading = signal(true);
  readonly query = signal('');

  constructor() {
    this.categoryService.getCategories().subscribe((categories) => {
      this.categories.set(categories);
      this.loading.set(false);
    });

    this.businessService.getFeatured(2).subscribe((featured) => {
      this.featured.set(featured);
    });

    this.businessService
      .search({ openNow: true })
      .pipe(map((businesses) => businesses.slice(0, 3)))
      .subscribe((nearby) => {
        this.nearby.set(nearby);
      });
  }

  onInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  onSearch(event: Event): void {
    event.preventDefault();
    const term = this.query().trim();

    this.router.navigate(['/categorias'], {
      queryParams: term ? { q: term } : {},
    });
  }
}
