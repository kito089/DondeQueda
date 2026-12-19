import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonContent, ReactiveFormsModule],
})
export class LoginPage {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  /** Si es `true`, la contraseña se ve como texto normal. */
  readonly showPassword = signal(false);

  /** Estado del envío para bloquear el botón mientras responde el backend. */
  readonly submitting = signal(false);
  readonly loginError = signal<string | null>(null);

  /**
   * Formulario reactivo: aquí viven los valores y las validaciones.
   * `nonNullable` evita que los campos pasen a `null`.
   */
  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    remember: [true],
  });

  /** Muestra u oculta la contraseña (botón del ojito). */
  togglePassword(): void {
    this.showPassword.update((visible) => !visible);
  }

  /** Se ejecuta al enviar el formulario. */
  onSubmit(): void {
    this.loginError.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);

    // Con `environment.useMockData` el AuthService responde con una sesión
    // de ejemplo; con el backend real hace POST /auth/login.
    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.submitting.set(false);
        this.router.navigateByUrl('/inicio');
      },
      error: () => {
        this.submitting.set(false);
        this.loginError.set(
          'No pudimos iniciar sesión. Revisa tus datos e inténtalo de nuevo.',
        );
      },
    });
  }
}
