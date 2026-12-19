/** Lee un valor JSON de `localStorage` sin romper la app si está corrupto. */
export function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

/** Guarda un valor JSON en `localStorage`. */
export function writeStored(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Almacenamiento no disponible (modo privado, cuota llena...). Se ignora.
  }
}

/** Elimina una clave de `localStorage`. */
export function removeStored(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // Sin acción.
  }
}

/** Claves usadas por la app. */
export const STORAGE_KEYS = {
  authUser: 'dq.auth.user',
  authToken: 'dq.auth.token',
  profile: 'dq.profile',
  publication: 'dq.publication',
} as const;
