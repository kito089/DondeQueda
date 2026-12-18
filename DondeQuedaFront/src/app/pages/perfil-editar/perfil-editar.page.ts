import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProfileService } from '../../core/services/profile.service';

/** Pantalla "Editar perfil" (Figma 80:113). */
@Component({
  selector: 'app-perfil-editar',
  templateUrl: './perfil-editar.page.html',
  styleUrls: ['./perfil-editar.page.scss'],
  imports: [ReactiveFormsModule, RouterLink],
})
export class PerfilEditarPage {
  private readonly fb = inject(FormBuilder);
  private readonly profileService = inject(ProfileService);
  private readonly router = inject(Router);

  readonly saving = signal(false);
  readonly avatarPreview = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
  });

  constructor() {
    this.profileService.getProfile().subscribe((profile) => {
      this.form.patchValue({ name: profile.name, email: profile.email });
      this.avatarPreview.set(profile.avatar);
    });
  }

  onPhotoSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.avatarPreview.set(String(reader.result));
    };
    reader.readAsDataURL(file);
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.profileService
      .updateProfile({
        ...this.form.getRawValue(),
        avatar: this.avatarPreview() ?? undefined,
      })
      .subscribe(() => {
        this.saving.set(false);
        this.router.navigateByUrl('/perfil');
      });
  }

  cancel(): void {
    this.router.navigateByUrl('/perfil');
  }
}
