import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PublicationService } from '../../core/services/publication.service';

/** Pantalla "Mi negocio" con sus dos estados: publicada y sin publicar. */
@Component({
  selector: 'app-mi-negocio',
  templateUrl: './mi-negocio.page.html',
  styleUrls: ['./mi-negocio.page.scss'],
  imports: [RouterLink],
})
export class MiNegocioPage {
  private readonly publicationService = inject(PublicationService);

  readonly publication = this.publicationService.publication;
  readonly loading = signal(true);
  readonly confirmingDelete = signal(false);
  readonly deleting = signal(false);

  constructor() {
    this.publicationService.getMyPublication().subscribe(() => {
      this.loading.set(false);
    });
  }

  askDelete(): void {
    this.confirmingDelete.set(true);
  }

  cancelDelete(): void {
    this.confirmingDelete.set(false);
  }

  deletePublication(): void {
    this.deleting.set(true);
    this.publicationService.deletePublication().subscribe(() => {
      this.deleting.set(false);
      this.confirmingDelete.set(false);
    });
  }
}
