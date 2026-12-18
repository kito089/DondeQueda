import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Business } from '../../core/models/business.model';
import { Category, CategorySlug } from '../../core/models/category.model';
import { BusinessService } from '../../core/services/business.service';
import { CategoryService } from '../../core/services/category.service';
import { BusinessCardComponent } from '../../shared/business-card/business-card.component';

/** Listado de negocios de una categoría (Figma 60:40 y equivalentes). */
@Component({
  selector: 'app-categoria',
  templateUrl: './categoria.page.html',
  styleUrls: ['./categoria.page.scss'],
  imports: [RouterLink, BusinessCardComponent],
})
export class CategoriaPage {
  private readonly categoryService = inject(CategoryService);
  private readonly businessService = inject(BusinessService);
  private readonly route = inject(ActivatedRoute);

  /** Llega desde la URL `/categoria/:slug`. */
  readonly slug = input.required<string>();

  readonly category = signal<Category | null>(null);
  readonly businesses = signal<Business[]>([]);
  readonly loading = signal(true);
  readonly query = signal('');
  readonly activeFilter = signal<string | null>(null);
  readonly notFound = signal(false);

  readonly visibleBusinesses = computed(() => {
    let results = this.businesses();
    const term = this.query().trim().toLowerCase();

    if (term) {
      results = results.filter(
        (item) =>
          item.name.toLowerCase().includes(term) ||
          item.description.toLowerCase().includes(term),
      );
    }

    const filter = this.activeFilter();
    if (filter === 'Abierto ahora' || filter === 'Disponible hoy') {
      results = results.filter((item) => item.open);
    }

    if (filter === 'Mejor valorados') {
      results = [...results].sort((a, b) => b.rating - a.rating);
    }

    return results;
  });

  constructor() {
    effect(() => {
      const slug = this.slug();
      const initialQuery = this.route.snapshot.queryParamMap.get('q') ?? '';
      this.load(slug as CategorySlug, initialQuery);
    });
  }

  onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  toggleFilter(filter: string): void {
    this.activeFilter.update((current) => (current === filter ? null : filter));
  }

  clearFilter(): void {
    this.activeFilter.set(null);
  }

  private load(slug: CategorySlug, initialQuery = ''): void {
    this.loading.set(true);
    this.notFound.set(false);
    this.businesses.set([]);
    this.query.set(initialQuery);
    this.activeFilter.set(null);

    this.categoryService.getCategory(slug).subscribe((category) => {
      this.category.set(category ?? null);
      if (!category) {
        this.notFound.set(true);
        this.loading.set(false);
      }
    });

    this.businessService.search({ category: slug }).subscribe((businesses) => {
      this.businesses.set(businesses);
      this.loading.set(false);
    });
  }
}
