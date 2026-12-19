import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { debounceTime, distinctUntilChanged, of, Subject, switchMap, tap } from 'rxjs';
import { Business } from '../../core/models/business.model';
import { Category } from '../../core/models/category.model';
import { BusinessService } from '../../core/services/business.service';
import { CategoryService } from '../../core/services/category.service';
import { BusinessCardComponent } from '../../shared/business-card/business-card.component';
import { CategoryTileComponent } from '../../shared/category-tile/category-tile.component';
import { FeaturedBusinessComponent } from '../../shared/featured-business/featured-business.component';

/** Pantalla "Explora por categoría" (Figma 47:67). */
@Component({
  selector: 'app-categorias',
  templateUrl: './categorias.page.html',
  styleUrls: ['./categorias.page.scss'],
  imports: [
    RouterLink,
    BusinessCardComponent,
    CategoryTileComponent,
    FeaturedBusinessComponent,
  ],
})
export class CategoriasPage {
  private readonly categoryService = inject(CategoryService);
  private readonly businessService = inject(BusinessService);
  private readonly route = inject(ActivatedRoute);
  private readonly search$ = new Subject<string>();

  readonly categories = signal<Category[]>([]);
  readonly featured = signal<Business[]>([]);
  readonly results = signal<Business[]>([]);
  readonly loading = signal(true);
  readonly searching = signal(false);
  readonly query = signal('');

  readonly visibleCategories = computed(() => {
    const term = this.query().trim().toLowerCase();
    if (!term) {
      return this.categories();
    }

    return this.categories().filter((category) =>
      category.name.toLowerCase().includes(term),
    );
  });

  readonly hasQuery = computed(() => this.query().trim().length >= 2);

  constructor() {
    this.search$
      .pipe(
        debounceTime(250),
        distinctUntilChanged(),
        tap((value) => this.searching.set(value.trim().length >= 2)),
        switchMap((value) =>
          value.trim().length >= 2
            ? this.businessService.search({ q: value })
            : of([]),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((businesses) => {
        this.results.set(businesses);
        this.searching.set(false);
      });

    // La búsqueda del inicio llega como `/categorias?q=...`.
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const initial = params.get('q') ?? '';
      this.query.set(initial);
      this.search$.next(initial);
    });

    this.categoryService.getCategories().subscribe((categories) => {
      this.categories.set(categories);
      this.loading.set(false);
    });

    this.businessService.getFeatured(2).subscribe((featured) => {
      this.featured.set(featured);
    });
  }

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.query.set(value);
    this.search$.next(value);
  }
}
