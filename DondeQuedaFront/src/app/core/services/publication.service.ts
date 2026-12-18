import { inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MOCK_CATEGORIES, MOCK_PUBLICATION } from '../data/mock-data';
import {
  Publication,
  PublicationFormValue,
} from '../models/publication.model';
import { mockResponse } from '../utils/mock-response';
import {
  readStored,
  STORAGE_KEYS,
  writeStored,
} from '../utils/storage.util';
import { ApiService } from './api.service';

/**
 * Ficha del negocio del usuario.
 *
 * La publicación se conserva en memoria (signal) y en `localStorage` para que
 * el flujo "crear / editar / eliminar" funcione sin backend.
 */
@Injectable({ providedIn: 'root' })
export class PublicationService {
  private readonly api = inject(ApiService);

  private readonly publicationState = signal<Publication | null>(
    readStored<Publication | null>(STORAGE_KEYS.publication, MOCK_PUBLICATION),
  );

  readonly publication = this.publicationState.asReadonly();

  getMyPublication(): Observable<Publication | null> {
    if (!environment.useMockData) {
      return this.api
        .get<Publication | null>('/me/publication')
        .pipe(tap((publication) => this.persist(publication)));
    }

    return mockResponse(this.publicationState());
  }

  createPublication(form: PublicationFormValue): Observable<Publication> {
    if (!environment.useMockData) {
      return this.api
        .post<Publication>('/me/publication', form)
        .pipe(tap((publication) => this.persist(publication)));
    }

    const publication: Publication = {
      id: `pub-${Date.now()}`,
      name: form.name,
      categorySlug: form.categorySlug,
      categoryName: this.resolveCategoryName(form.categorySlug),
      description: form.description,
      address: form.address,
      phone: form.phone,
      coverImage:
        form.coverImage || 'assets/img/businesses/comida-tortas.png',
      status: 'published',
      updatedAt: new Date().toISOString(),
    };

    return mockResponse(publication).pipe(
      tap((created) => this.persist(created)),
    );
  }

  updatePublication(
    id: string,
    form: PublicationFormValue,
  ): Observable<Publication> {
    if (!environment.useMockData) {
      return this.api
        .put<Publication>(`/me/publication`, form)
        .pipe(tap((publication) => this.persist(publication)));
    }

    const current = this.publicationState();
    const publication: Publication = {
      id,
      name: form.name,
      categorySlug: form.categorySlug,
      categoryName: this.resolveCategoryName(form.categorySlug),
      description: form.description,
      address: form.address,
      phone: form.phone,
      coverImage:
        form.coverImage ||
        current?.coverImage ||
        'assets/img/businesses/comida-tortas.png',
      status: current?.status ?? 'published',
      updatedAt: new Date().toISOString(),
    };

    return mockResponse(publication).pipe(
      tap((updated) => this.persist(updated)),
    );
  }

  deletePublication(): Observable<void> {
    if (!environment.useMockData) {
      return this.api.delete<void>('/me/publication').pipe(
        tap(() => this.persist(null)),
      );
    }

    return mockResponse(undefined).pipe(tap(() => this.persist(null)));
  }

  private persist(publication: Publication | null): void {
    this.publicationState.set(publication);
    writeStored(STORAGE_KEYS.publication, publication);
  }

  private resolveCategoryName(slug: PublicationFormValue['categorySlug']): string {
    return MOCK_CATEGORIES.find((category) => category.slug === slug)?.name ?? 'Sin categoría';
  }
}
