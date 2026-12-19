import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MOCK_BUSINESSES, MOCK_FEATURED_IDS } from '../data/mock-data';
import { Business, BusinessQuery } from '../models/business.model';
import { mockResponse } from '../utils/mock-response';
import { ApiService } from './api.service';

/**
 * Búsqueda de negocios.
 *
 * En modo mock se filtra en memoria para que los filtros de las pantallas
 * funcionen igual que lo harán contra el backend.
 */
@Injectable({ providedIn: 'root' })
export class BusinessService {
  private readonly api = inject(ApiService);

  search(query: BusinessQuery = {}): Observable<Business[]> {
    if (!environment.useMockData) {
      return this.api.get<Business[]>('/businesses', {
        category: query.category,
        q: query.q,
        openNow: query.openNow,
        filter: query.filter,
        page: query.page,
        pageSize: query.pageSize,
      });
    }

    let results = [...MOCK_BUSINESSES];

    if (query.category) {
      results = results.filter((item) => item.categorySlug === query.category);
    }

    if (query.openNow) {
      results = results.filter((item) => item.open);
    }

    if (query.q?.trim()) {
      const term = query.q.trim().toLowerCase();
      results = results.filter(
        (item) =>
          item.name.toLowerCase().includes(term) ||
          item.description.toLowerCase().includes(term),
      );
    }

    if (query.filter === 'Mejor valorados') {
      results = results.sort((a, b) => b.rating - a.rating);
    }

    return mockResponse(results);
  }

  getFeatured(limit = 2): Observable<Business[]> {
    if (!environment.useMockData) {
      return this.api.get<Business[]>('/businesses/featured', { limit });
    }

    const featured = MOCK_FEATURED_IDS.map((id) =>
      MOCK_BUSINESSES.find((item) => item.id === id),
    ).filter((item): item is Business => item !== undefined);

    return mockResponse(featured.slice(0, limit));
  }

  getById(id: string): Observable<Business | undefined> {
    if (environment.useMockData) {
      return mockResponse(MOCK_BUSINESSES.find((item) => item.id === id));
    }

    return this.api.get<Business>(`/businesses/${id}`);
  }
}
