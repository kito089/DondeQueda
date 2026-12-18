import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Category, CategorySlug } from '../../core/models/category.model';
import {
  Publication,
  PublicationFormValue,
} from '../../core/models/publication.model';
import { CategoryService } from '../../core/services/category.service';
import { PublicationService } from '../../core/services/publication.service';

/** Alta y edición de la publicación del negocio (Figma 81:6 / 81:14). */
@Component({
  selector: 'app-publicacion-form',
  templateUrl: './publicacion-form.page.html',
  styleUrls: ['./publicacion-form.page.scss'],
  imports: [ReactiveFormsModule, RouterLink],
})
export class PublicacionFormPage implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly categoryService = inject(CategoryService);
  private readonly publicationService = inject(PublicationService);
  private readonly router = inject(Router);

  /** `create` o `edit`, definido en los datos de la ruta. */
  readonly mode = input<'create' | 'edit'>('create');

  readonly categories = signal<Category[]>([]);
  readonly coverPreview = signal<string | null>(null);
  readonly saving = signal(false);
  readonly loading = signal(true);
  readonly notFound = signal(false);

  private editingId: string | null = null;

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    categorySlug: ['', [Validators.required]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    address: ['', [Validators.required]],
    phone: ['', [Validators.required, Validators.pattern(/^[\d\s()+-]{7,}$/)]],
    coverImage: [''],
  });

  constructor() {
    this.categoryService.getCategories().subscribe((categories) => {
      this.categories.set(categories);
    });
  }

  ngOnInit(): void {
    if (this.mode() === 'edit') {
      const current = this.publicationService.publication();
      if (current) {
        this.fill(current);
        return;
      }

      this.publicationService.getMyPublication().subscribe((publication) => {
        if (publication) {
          this.fill(publication);
        } else {
          this.notFound.set(true);
        }
        this.loading.set(false);
      });
      return;
    }

    this.loading.set(false);
  }

  onCoverSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.coverPreview.set(String(reader.result));
    };
    reader.readAsDataURL(file);
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const payload: PublicationFormValue = {
      name: raw.name.trim(),
      categorySlug: (raw.categorySlug || null) as CategorySlug | null,
      description: raw.description.trim(),
      address: raw.address.trim(),
      phone: raw.phone.trim(),
      coverImage: this.coverPreview() ?? '',
    };

    this.saving.set(true);

    const request =
      this.mode() === 'edit' && this.editingId
        ? this.publicationService.updatePublication(this.editingId, payload)
        : this.publicationService.createPublication(payload);

    request.subscribe(() => {
      this.saving.set(false);
      this.router.navigateByUrl('/mi-negocio');
    });
  }

  cancel(): void {
    this.router.navigateByUrl('/mi-negocio');
  }

  private fill(publication: Publication): void {
    this.editingId = publication.id;
    this.form.patchValue({
      name: publication.name,
      categorySlug: publication.categorySlug ?? '',
      description: publication.description,
      address: publication.address,
      phone: publication.phone,
      coverImage: publication.coverImage,
    });
    this.coverPreview.set(publication.coverImage);
    this.loading.set(false);
  }
}
