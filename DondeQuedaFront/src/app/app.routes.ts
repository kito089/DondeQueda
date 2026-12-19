import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    // Estructura común: sidebar en escritorio y barra inferior en móvil.
    path: '',
    loadComponent: () =>
      import('./layout/app-shell.component').then((m) => m.AppShellComponent),
    children: [
      {
        path: 'inicio',
        loadComponent: () => import('./pages/inicio/inicio.page').then((m) => m.InicioPage),
      },
      {
        path: 'categorias',
        loadComponent: () =>
          import('./pages/categorias/categorias.page').then((m) => m.CategoriasPage),
      },
      {
        path: 'categoria/:slug',
        loadComponent: () =>
          import('./pages/categoria/categoria.page').then((m) => m.CategoriaPage),
      },
      {
        path: 'perfil',
        loadComponent: () => import('./pages/perfil/perfil.page').then((m) => m.PerfilPage),
      },
      {
        path: 'perfil/editar',
        loadComponent: () =>
          import('./pages/perfil-editar/perfil-editar.page').then(
            (m) => m.PerfilEditarPage,
          ),
      },
      {
        path: 'mi-negocio',
        loadComponent: () =>
          import('./pages/mi-negocio/mi-negocio.page').then((m) => m.MiNegocioPage),
      },
      {
        path: 'mi-negocio/nueva',
        data: { mode: 'create' },
        loadComponent: () =>
          import('./pages/publicacion-form/publicacion-form.page').then(
            (m) => m.PublicacionFormPage,
          ),
      },
      {
        path: 'mi-negocio/editar',
        data: { mode: 'edit' },
        loadComponent: () =>
          import('./pages/publicacion-form/publicacion-form.page').then(
            (m) => m.PublicacionFormPage,
          ),
      },
      {
        path: '',
        redirectTo: 'inicio',
        pathMatch: 'full',
      },
    ],
  },
  {
    // Ruta antigua del home de ejemplo.
    path: 'home',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
