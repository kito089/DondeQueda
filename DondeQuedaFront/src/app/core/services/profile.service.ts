import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MOCK_PROFILE } from '../data/mock-data';
import { UpdateProfileRequest, UserProfile } from '../models/profile.model';
import { mockResponse } from '../utils/mock-response';
import {
  readStored,
  STORAGE_KEYS,
  writeStored,
} from '../utils/storage.util';
import { ApiService } from './api.service';
import { AuthService } from './auth.service';

/** Perfil público/privado del usuario. */
@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly api = inject(ApiService);
  private readonly auth = inject(AuthService);

  getProfile(): Observable<UserProfile> {
    if (!environment.useMockData) {
      return this.api.get<UserProfile>('/profile');
    }

    return mockResponse(
      readStored<UserProfile>(STORAGE_KEYS.profile, MOCK_PROFILE),
    );
  }

  updateProfile(data: UpdateProfileRequest): Observable<UserProfile> {
    if (!environment.useMockData) {
      return this.api
        .put<UserProfile>('/profile', data)
        .pipe(tap((profile) => this.auth.updateUser(profile)));
    }

    const profile: UserProfile = {
      ...readStored<UserProfile>(STORAGE_KEYS.profile, MOCK_PROFILE),
      ...data,
    };

    return mockResponse(profile).pipe(
      tap((updated) => {
        writeStored(STORAGE_KEYS.profile, updated);
        this.auth.updateUser(updated);
      }),
    );
  }
}
