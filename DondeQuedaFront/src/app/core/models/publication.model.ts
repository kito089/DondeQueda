import { CategorySlug } from './category.model';

export type PublicationStatus = 'draft' | 'published';

/**
 * Ficha pública de un negocio.
 * `id` lo genera el back; en modo mock se genera en el servicio.
 */
export interface Publication {
  id: string;
  name: string;
  categorySlug: CategorySlug | null;
  categoryName: string;
  description: string;
  address: string;
  phone: string;
  coverImage: string;
  status: PublicationStatus;
  updatedAt: string;
}

export interface PublicationFormValue {
  name: string;
  categorySlug: CategorySlug | null;
  description: string;
  address: string;
  phone: string;
  coverImage: string;
}
