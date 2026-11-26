import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonContent, ReactiveFormsModule],
})
export class LoginPage {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  /** Si es `true`, la contraseña se ve como texto normal. */
  readonly showPassword = signal(false);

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
    // Si hay errores, los marcamos como "tocados" para que se muestren.
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, remember } = this.form.getRawValue();

    // TODO: aquí llamas a tu servicio de autenticación con email y password.
    // Por ahora solo mostramos los datos en consola para comprobar el flujo.
    console.log('Inicio de sesión para:', email, '| Recordar sesión:', remember);

    // Navegamos al home para que puedas ver el flujo completo.
    this.router.navigateByUrl('/home');
  }
}
