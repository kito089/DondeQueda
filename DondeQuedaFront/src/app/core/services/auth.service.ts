import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MOCK_PROFILE } from '../data/mock-data';
import {
  AuthResponse,
  AuthUser,
  LoginCredentials,
} from '../models/auth.model';
import { UserProfile } from '../models/profile.model';
import { mockResponse } from '../utils/mock-response';
import {
  readStored,
  removeStored,
  STORAGE_KEYS,
  writeStored,
} from '../utils/storage.util';
import { ApiService } from './api.service';

/**
 * Sesión del usuario.
 *
 * `user` es un signal, así que la barra lateral, el perfil y el resto de la
 * app reaccionan solos cuando cambia la sesión.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiService);

  private readonly userState = signal<AuthUser | null>(
    readStored<AuthUser | null>(STORAGE_KEYS.authUser, null),
  );

  readonly user = this.userState.asReadonly();
  readonly isAuthenticated = computed(() => this.userState() !== null);

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    if (!environment.useMockData) {
      return this.api
        .post<AuthResponse>('/auth/login', credentials)
        .pipe(tap((response) => this.persistSession(response)));
    }

    const response: AuthResponse = {
      token: 'mock-token',
      user: toAuthUser(MOCK_PROFILE),
    };

    return mockResponse(response, 500).pipe(
      tap((result) => this.persistSession(result)),
    );
  }

  logout(): void {
    this.userState.set(null);
    removeStored(STORAGE_KEYS.authUser);
    removeStored(STORAGE_KEYS.authToken);
  }

  /** Mantiene sincronizados los datos del usuario al editar el perfil. */
  updateUser(data: Partial<AuthUser>): void {
    const current = this.userState();
    if (!current) {
      return;
    }

    const updated = { ...current, ...data };
    this.userState.set(updated);
    writeStored(STORAGE_KEYS.authUser, updated);
  }

  private persistSession(response: AuthResponse): void {
    this.userState.set(response.user);
    writeStored(STORAGE_KEYS.authUser, response.user);
    writeStored(STORAGE_KEYS.authToken, response.token);
  }
}

function toAuthUser(profile: UserProfile): AuthUser {
  return {
    id: profile.id,
    name: profile.name,
    email: profile.email,
    avatar: profile.avatar,
    role: profile.role,
  };
}
