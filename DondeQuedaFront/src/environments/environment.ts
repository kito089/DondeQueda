// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

/**
 * Configuración de la app.
 *
 * `apiUrl` es la base del backend (DondeQuedaBack). Todos los servicios
 * (`AuthService`, `CategoryService`, ...) construyen sus rutas a partir de
 * esta URL, así que cuando el back esté listo solo hay que cambiarla aquí.
 *
 * `useMockData` permite desarrollar la interfaz sin backend:
 *  - `true`  -> los servicios devuelven los datos de `core/data/mock-data.ts`.
 *  - `false` -> los servicios llaman a la API real con `HttpClient`.
 */
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  useMockData: true,
};
