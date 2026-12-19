import { Business } from '../models/business.model';
import { Category } from '../models/category.model';
import { Publication } from '../models/publication.model';
import { UserProfile } from '../models/profile.model';

/**
 * Datos de ejemplo tomados de los diseños de Figma.
 * Solo se usan cuando `environment.useMockData` es `true`.
 */

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'cat-comida',
    slug: 'comida',
    name: 'Comida',
    subtitle: 'Sabores que hacen sentir en casa.',
    icon: 'assets/icons/food.svg',
    tileColor: 'cafe',
    searchPlaceholder: 'Buscar en comida',
    filters: ['Abierto ahora', 'A domicilio', 'Mejor valorados'],
    businessCount: 128,
  },
  {
    id: 'cat-salud',
    slug: 'salud',
    name: 'Salud',
    subtitle: 'Encuentra atención y bienestar cerca.',
    icon: 'assets/icons/health.svg',
    tileColor: 'verde',
    searchPlaceholder: 'Buscar en salud',
    filters: ['Abierto ahora', 'Farmacias', 'Consultorios'],
    businessCount: 64,
  },
  {
    id: 'cat-servicios',
    slug: 'servicios',
    name: 'Servicios',
    subtitle: 'Expertos locales para lo que necesitas.',
    icon: 'assets/icons/tools.svg',
    tileColor: 'cafe',
    searchPlaceholder: 'Buscar en servicios',
    filters: ['Disponible hoy', 'A domicilio', 'Mejor valorados'],
    businessCount: 97,
  },
  {
    id: 'cat-moda',
    slug: 'moda',
    name: 'Moda',
    subtitle: 'Descubre tu estilo en negocios locales.',
    icon: 'assets/icons/fashion.svg',
    tileColor: 'cafe',
    searchPlaceholder: 'Buscar en moda',
    filters: ['Abierto ahora', 'Ropa', 'Accesorios'],
    businessCount: 53,
  },
  {
    id: 'cat-hogar',
    slug: 'hogar',
    name: 'Hogar',
    subtitle: 'Todo para hacer tu espacio más tuyo.',
    icon: 'assets/icons/home-tile.svg',
    tileColor: 'verde',
    searchPlaceholder: 'Buscar en hogar',
    filters: ['Abierto ahora', 'Muebles', 'Decoración'],
    businessCount: 71,
  },
  {
    id: 'cat-tiendas',
    slug: 'tiendas',
    name: 'Tiendas',
    subtitle: 'Lo que buscas, a unas calles de ti.',
    icon: 'assets/icons/store-tile.svg',
    tileColor: 'cafe',
    searchPlaceholder: 'Buscar en tiendas',
    filters: ['Abierto ahora', 'Abarrotes', 'Papelerías'],
    businessCount: 142,
  },
  {
    id: 'cat-transporte',
    slug: 'transporte',
    name: 'Transporte',
    subtitle: 'Muévete y envía con ayuda local.',
    icon: 'assets/icons/truck.svg',
    tileColor: 'cafe',
    searchPlaceholder: 'Buscar en transporte',
    filters: ['Disponible hoy', 'Taxis', 'Envíos'],
    businessCount: 38,
  },
  {
    id: 'cat-eventos',
    slug: 'eventos',
    name: 'Eventos',
    subtitle: 'Haz especial tu próxima celebración.',
    icon: 'assets/icons/event.svg',
    tileColor: 'verde',
    searchPlaceholder: 'Buscar en eventos',
    filters: ['Con reservación', 'Salones', 'Decoración'],
    businessCount: 46,
  },
];

const business = (
  id: string,
  categorySlug: Business['categorySlug'],
  name: string,
  description: string,
  image: string,
  rating: number,
  reviews: number,
  distance: string,
  open: boolean,
  address: string,
  phone: string,
  featured = false,
): Business => ({
  id,
  categorySlug,
  name,
  description,
  image,
  rating,
  reviews,
  distance,
  open,
  address,
  phone,
  featured,
});

export const MOCK_BUSINESSES: Business[] = [
  // Comida
  business('biz-comida-1', 'comida', 'Tortas el toro', 'Tortas de muchos sabores estilo sinaloa', 'assets/img/businesses/comida-tortas.png', 4.8, 32, '450 m', true, 'Calle Hidalgo 210, Teocaltiche', '347 000 0000', true),
  business('biz-comida-2', 'comida', 'Cenaduría Doña Tere', 'Antojitos mexicanos · Cocina local', 'assets/img/businesses/comida-cenaduria.png', 4.9, 48, '650 m', true, 'Calle Juárez 45, Teocaltiche', '347 000 0001', true),
  business('biz-comida-3', 'comida', 'Pizzería El Pueblo', 'Pizza artesanal · Para compartir', 'assets/img/businesses/comida-pizzeria.png', 4.7, 26, '1.2 km', false, 'Av. Constitución 88, Teocaltiche', '347 000 0002'),

  // Salud
  business('biz-salud-1', 'salud', 'Farmacia del Centro', 'Medicamentos y cuidado personal', 'assets/img/businesses/salud-farmacia.png', 4.8, 41, '300 m', true, 'Calle Morelos 12, Teocaltiche', '347 000 0010'),
  business('biz-salud-2', 'salud', 'Dental Sonríe', 'Odontología · Atención con cita', 'assets/img/businesses/salud-dental.png', 4.9, 35, '800 m', true, 'Calle Allende 230, Teocaltiche', '347 000 0011'),
  business('biz-salud-3', 'salud', 'Clínica Bienestar', 'Medicina general y prevención', 'assets/img/businesses/salud-clinica.png', 4.7, 22, '1.1 km', false, 'Av. López Mateos 67, Teocaltiche', '347 000 0012'),

  // Servicios
  business('biz-servicios-1', 'servicios', 'Taller Ramírez', 'Mecánica automotriz · Afinaciones', 'assets/img/businesses/servicios-taller.png', 4.8, 36, '700 m', true, 'Calle Zaragoza 310, Teocaltiche', '347 000 0020'),
  business('biz-servicios-2', 'servicios', 'Plomería Express', 'Reparaciones e instalaciones', 'assets/img/businesses/servicios-plomeria.png', 4.9, 28, '1.3 km', true, 'Calle Guerrero 128, Teocaltiche', '347 000 0021'),
  business('biz-servicios-3', 'servicios', 'Estética Luna', 'Cortes, color y cuidado personal', 'assets/img/businesses/servicios-estetica.png', 4.7, 45, '550 m', false, 'Calle Victoria 76, Teocaltiche', '347 000 0022'),

  // Moda
  business('biz-moda-1', 'moda', 'Boutique Magnolia', 'Ropa de temporada · Estilo casual', 'assets/img/businesses/moda-boutique.png', 4.8, 24, '450 m', true, 'Calle Hidalgo 156, Teocaltiche', '347 000 0030'),
  business('biz-moda-2', 'moda', 'Calzado La Plaza', 'Calzado para toda la familia', 'assets/img/businesses/moda-calzado.png', 4.7, 31, '600 m', true, 'Calle Juárez 210, Teocaltiche', '347 000 0031'),
  business('biz-moda-3', 'moda', 'Accesorios Mía', 'Joyería y detalles para tu día', 'assets/img/businesses/moda-accesorios.png', 4.9, 19, '950 m', false, 'Calle Morelos 340, Teocaltiche', '347 000 0032'),

  // Hogar
  business('biz-hogar-1', 'hogar', 'Muebles Los Pinos', 'Muebles para cada espacio', 'assets/img/businesses/hogar-muebles.png', 4.8, 29, '1.2 km', true, 'Carretera a Jalpa 45, Teocaltiche', '347 000 0040'),
  business('biz-hogar-2', 'hogar', 'Decora Casa', 'Decoración · Detalles con encanto', 'assets/img/businesses/hogar-decora.png', 4.9, 21, '800 m', true, 'Calle Allende 88, Teocaltiche', '347 000 0041'),
  business('biz-hogar-3', 'hogar', 'Ferretería El Roble', 'Herramientas y soluciones para casa', 'assets/img/businesses/hogar-ferreteria.png', 4.7, 38, '500 m', false, 'Calle Zaragoza 190, Teocaltiche', '347 000 0042'),

  // Tiendas
  business('biz-tiendas-1', 'tiendas', 'Abarrotes La Esquina', 'Despensa y productos del día', 'assets/img/businesses/tiendas-abarrotes.png', 4.8, 52, '200 m', true, 'Calle Guerrero 22, Teocaltiche', '347 000 0050'),
  business('biz-tiendas-2', 'tiendas', 'Papelería Arcoíris', 'Útiles escolares y artículos de oficina', 'assets/img/businesses/tiendas-papeleria.png', 4.9, 27, '400 m', true, 'Calle Victoria 145, Teocaltiche', '347 000 0051'),
  business('biz-tiendas-3', 'tiendas', 'Regalos Bonito', 'Detalles para cada ocasión', 'assets/img/businesses/tiendas-regalos.png', 4.7, 18, '750 m', false, 'Calle Hidalgo 320, Teocaltiche', '347 000 0052'),

  // Transporte
  business('biz-transporte-1', 'transporte', 'Taxi Seguro Centro', 'Traslados locales · Servicio directo', 'assets/img/businesses/transporte-taxi.png', 4.8, 64, '350 m', true, 'Plaza Principal, Teocaltiche', '347 000 0060'),
  business('biz-transporte-2', 'transporte', 'Envíos Rápidos', 'Mensajería y paquetería local', 'assets/img/businesses/transporte-envios.png', 4.9, 33, '900 m', true, 'Calle Morelos 400, Teocaltiche', '347 000 0061'),
  business('biz-transporte-3', 'transporte', 'Mudanzas del Valle', 'Fletes y mudanzas · Con cuidado', 'assets/img/businesses/transporte-mudanzas.png', 4.7, 25, '1.5 km', false, 'Carretera a Jalpa 120, Teocaltiche', '347 000 0062'),

  // Eventos
  business('biz-eventos-1', 'eventos', 'Salón Los Olivos', 'Bodas y celebraciones especiales', 'assets/img/businesses/eventos-salon.png', 4.9, 46, '1.4 km', true, 'Camino a Los Olivos 10, Teocaltiche', '347 000 0070'),
  business('biz-eventos-2', 'eventos', 'Fiesta Bonita', 'Decoración y renta de mobiliario', 'assets/img/businesses/eventos-fiesta.png', 4.8, 30, '1.1 km', true, 'Calle Allende 56, Teocaltiche', '347 000 0071'),
  business('biz-eventos-3', 'eventos', 'Pastelería Dulce Momento', 'Pasteles para celebrar a tu manera', 'assets/img/businesses/eventos-pasteleria.png', 4.9, 57, '650 m', false, 'Calle Juárez 330, Teocaltiche', '347 000 0072'),
];

export const MOCK_PROFILE: UserProfile = {
  id: 'user-lucia',
  name: 'Lucía García',
  email: 'lucia@example.com',
  avatar: 'assets/img/avatars/lucia.png',
  role: 'business',
};

export const MOCK_PUBLICATION: Publication = {
  id: 'pub-tortas-el-toro',
  name: 'Tortas el toro',
  categorySlug: 'comida',
  categoryName: 'Comida',
  description: 'Tortas de muchos sabores estilo sinaloa',
  address: 'Calle Hidalgo 210, Teocaltiche',
  phone: '347 000 0000',
  coverImage: 'assets/img/businesses/comida-tortas.png',
  status: 'published',
  updatedAt: '2026-11-02T12:00:00.000Z',
};

/** Favoritos que se muestran en la pantalla de categorías (Figma 47:67). */
export const MOCK_FEATURED_IDS = ['biz-comida-1', 'biz-comida-2'];
