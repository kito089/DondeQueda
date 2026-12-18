import { HttpParams } from '@angular/common/http';

/** Convierte un objeto de parámetros en `HttpParams` omitiendo valores vacíos. */
export function toHttpParams(
  params: Record<string, string | number | boolean | undefined | null>,
): HttpParams {
  let httpParams = new HttpParams();

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') {
      continue;
    }
    httpParams = httpParams.set(key, String(value));
  }

  return httpParams;
}
