import { CategorySlug } from './category.model';

/**
 * Negocio tal y como lo consume la app.
 * `distance` llega formateado desde el back (ej. "450 m" o "1.2 km")
 * porque depende de la ubicación del usuario.
 */
export interface Business {
  id: string;
  name: string;
  categorySlug: CategorySlug;
  description: string;
  image: string;
  rating: number;
  reviews: number;
  distance: string;
  open: boolean;
  phone: string;
  address: string;
  latitude?: number;
  longitude?: number;
  featured?: boolean;
}

/** Parámetros que se enviarán al back al consultar negocios. */
export interface BusinessQuery {
  category?: CategorySlug;
  q?: string;
  openNow?: boolean;
  filter?: string;
  page?: number;
  pageSize?: number;
}
