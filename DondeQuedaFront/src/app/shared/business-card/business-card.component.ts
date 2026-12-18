import { Component, computed, input } from '@angular/core';
import { Business } from '../../core/models/business.model';

/** Tarjeta horizontal de negocio usada en los listados por categoría. */
@Component({
  selector: 'app-business-card',
  templateUrl: './business-card.component.html',
  styleUrls: ['./business-card.component.scss'],
})
export class BusinessCardComponent {
  readonly business = input.required<Business>();

  readonly callUrl = computed(
    () => `tel:${this.business().phone.replace(/\s+/g, '')}`,
  );

  readonly routeUrl = computed(
    () =>
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        this.business().address,
      )}`,
  );
}
