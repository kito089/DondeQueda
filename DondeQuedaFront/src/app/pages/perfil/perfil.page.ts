import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserProfile } from '../../core/models/profile.model';
import { AuthService } from '../../core/services/auth.service';
import { ProfileService } from '../../core/services/profile.service';

/** Pantalla de perfil (Figma 80:2). */
@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [RouterLink],
})
export class PerfilPage {
  private readonly auth = inject(AuthService);
  private readonly profileService = inject(ProfileService);
  private readonly router = inject(Router);

  readonly user = this.auth.user;
  readonly profile = signal<UserProfile | null>(null);
  readonly pending = signal<string | null>(null);

  constructor() {
    this.profileService.getProfile().subscribe((profile) => {
      this.profile.set(profile);
    });
  }

  showPending(label: string): void {
    this.pending.set(label);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
