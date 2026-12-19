import {
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { AuthService } from '../core/services/auth.service';

type Section = 'inicio' | 'categorias' | 'negocio' | 'perfil';

/**
 * Estructura común de la app:
 *  - En escritorio: barra lateral fija con la navegación.
 *  - En móvil: barra inferior con tres accesos, como en Figma.
 */
@Component({
  selector: 'app-app-shell',
  templateUrl: './app-shell.component.html',
  styleUrls: ['./app-shell.component.scss'],
  imports: [RouterLink, RouterOutlet],
})
export class AppShellComponent {
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  private readonly main = viewChild<ElementRef<HTMLElement>>('appMain');

  readonly user = this.auth.user;

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => this.router.url),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  constructor() {
    // El área de contenido tiene su propio scroll (el documento está fijo
    // por Ionic), así que al navegar volvemos arriba manualmente.
    effect(() => {
      this.url();
      this.main()?.nativeElement.scrollTo({ top: 0 });
    });
  }

  readonly activeSection = computed<Section>(() => {
    const url = this.url();

    if (url.startsWith('/categoria')) {
      return 'categorias';
    }
    if (url.startsWith('/mi-negocio')) {
      return 'negocio';
    }
    if (url.startsWith('/perfil')) {
      return 'perfil';
    }
    return 'inicio';
  });
}
