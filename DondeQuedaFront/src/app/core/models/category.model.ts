export type CategorySlug =
  | 'comida'
  | 'salud'
  | 'servicios'
  | 'moda'
  | 'hogar'
  | 'tiendas'
  | 'transporte'
  | 'eventos';

export type TileColor = 'cafe' | 'verde';

/**
 * Categoría del directorio.
 * El `slug` es el identificador estable que viaja en la URL y en la API.
 */
export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  subtitle: string;
  icon: string;
  tileColor: TileColor;
  searchPlaceholder: string;
  filters: string[];
  businessCount: number;
}
