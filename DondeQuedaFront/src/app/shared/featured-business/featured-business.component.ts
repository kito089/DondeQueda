import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Business } from '../../core/models/business.model';

/** Tarjeta compacta de "Favoritos de la comunidad". */
@Component({
  selector: 'app-featured-business',
  templateUrl: './featured-business.component.html',
  styleUrls: ['./featured-business.component.scss'],
  imports: [RouterLink],
})
export class FeaturedBusinessComponent {
  readonly business = input.required<Business>();

  readonly link = computed(() => ['/categoria', this.business().categorySlug]);
  readonly queryParams = computed(() => ({ q: this.business().name }));
}
