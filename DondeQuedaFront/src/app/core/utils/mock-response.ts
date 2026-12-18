import { delay, Observable, of } from 'rxjs';

/**
 * Devuelve los datos mock simulando la latencia de una petición real.
 * Mantener la misma firma `Observable<T>` permite cambiar de mock a API
 * sin tocar las pantallas.
 */
export function mockResponse<T>(data: T, ms = 300): Observable<T> {
  return of(data).pipe(delay(ms));
}
