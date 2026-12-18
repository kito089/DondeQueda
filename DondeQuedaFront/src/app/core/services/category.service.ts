import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MOCK_CATEGORIES } from '../data/mock-data';
import { Category, CategorySlug } from '../models/category.model';
import { mockResponse } from '../utils/mock-response';
import { ApiService } from './api.service';

/**
 * Catálogo de categorías del directorio.
 *
 * Las pantallas solo conocen este servicio; si mañana el back cambia el
 * formato, se ajusta aquí y no en cada página.
 */
@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly api = inject(ApiService);

  getCategories(): Observable<Category[]> {
    if (environment.useMockData) {
      return mockResponse([...MOCK_CATEGORIES]);
    }

    return this.api.get<Category[]>('/categories');
  }

  getCategory(slug: CategorySlug): Observable<Category | undefined> {
    if (environment.useMockData) {
      return mockResponse(MOCK_CATEGORIES.find((category) => category.slug === slug));
    }

    return this.api.get<Category>(`/categories/${slug}`);
  }
}
