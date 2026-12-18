import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Category } from '../../core/models/category.model';

/** Acceso cuadrado a una categoría (grid de Inicio y Categorías). */
@Component({
  selector: 'app-category-tile',
  template: `
    <a class="category-tile" [routerLink]="['/categoria', category().slug]">
      <span
        class="category-tile__icon"
        [class.category-tile__icon--cafe]="category().tileColor === 'cafe'"
        [class.category-tile__icon--verde]="category().tileColor === 'verde'"
      >
        <img [src]="category().icon" [alt]="''" />
      </span>
      <span class="category-tile__label">{{ category().name }}</span>
    </a>
  `,
  imports: [RouterLink],
})
export class CategoryTileComponent {
  readonly category = input.required<Category>();
}
