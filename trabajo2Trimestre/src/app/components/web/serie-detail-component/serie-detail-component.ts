import { Component, computed, effect, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SerieService } from '../../../services/serie-service';
import { Categoria, SeriePayload } from '../../../common/models/serie.model';

@Component({
  selector: 'app-serie-detail-component',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterLink],
  templateUrl: './serie-detail-component.html',
  styleUrl: './serie-detail-component.css',
})
export class SerieDetailComponent implements OnInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly serieService = inject(SerieService);

  // Si hay un id en la URL (y no es 'new'), estamos editando; si no, creando
  readonly serieId = signal<string | null>(null);
  readonly isEditMode = computed(() => !!this.serieId() && this.serieId() !== 'new');

  // Listas dinámicas para imágenes y categorías seleccionadas
  readonly imagenes = signal<string[]>([]);
  readonly newImgUrl = signal('');
  readonly selectedCategorias = signal<Categoria[]>([]);
  readonly newCatName = signal('');
  readonly newCatImage = signal('');
  readonly confirmDelete = signal(false);

  // Para mostrar los errores de imágenes y categorías
  readonly imgError = signal('');
  readonly enviado = signal(false);

  // Formulario reactivo con las validaciones de cada campo
  readonly serieForm = this.fb.nonNullable.group({
    titulo: ['', [Validators.required, Validators.minLength(2)]],
    fechaEmision: ['', [Validators.required]],
    numeroCapitulos: [1, [Validators.required, Validators.min(1), Validators.pattern('^[0-9]+$')]],
    sinopsis: ['', [Validators.required, Validators.minLength(5)]],
  });

  constructor() {
    // Cuando llegan los datos de la serie desde la API en modo edición, rellenamos el formulario
    effect(() => {
      const response = this.serieService.movieDetailResource.value();
      if (this.isEditMode() && response?.results) {
        const serie = response.results;
        const formattedDate = serie.fechaEmision
          ? new Date(serie.fechaEmision).toISOString().split('T')[0]
          : '';

        this.serieForm.patchValue({
          titulo: serie.titulo,
          fechaEmision: formattedDate,
          numeroCapitulos: serie.numeroCapitulos ?? 1,
          sinopsis: serie.sinopsis,
        });
        this.imagenes.set([...(serie.imagenes ?? [])]);
        this.selectedCategorias.set([...(serie.categorias ?? [])]);
      }
    });
  }

  // Leemos el :id de la ruta al entrar en el componente
  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      this.serieId.set(id);
      this.serieService.setSelectedSerieId(id);

      if (!id || id === 'new') {
        this.serieForm.reset({ titulo: '', fechaEmision: '', numeroCapitulos: 1, sinopsis: '' });
        this.imagenes.set([]);
        this.selectedCategorias.set([]);
      }
    });
  }

  // Limpiamos la serie seleccionada al salir de la página
  ngOnDestroy(): void {
    this.serieService.setSelectedSerieId(null);
  }

  // Añade una URL de imagen a la lista si no está repetida
  addImage(): void {
    const url = this.newImgUrl().trim();
    if (!url) return;
    if (!url.startsWith('http')) {
      this.imgError.set('La URL debe empezar por http.');
      return;
    }
    this.imgError.set('');
    if (!this.imagenes().includes(url)) {
      this.imagenes.update((list) => [...list, url]);
    }
    this.newImgUrl.set('');
  }

  // Quita una imagen por su posición
  removeImage(index: number): void {
    this.imagenes.update((list) => list.filter((_, i) => i !== index));
  }

  // Comprueba si una categoría ya está marcada
  isCategorySelected(cat: Categoria): boolean {
    return this.selectedCategorias().some(
      (c) => c.nombre.toLowerCase() === cat.nombre.toLowerCase(),
    );
  }

  // Marca o desmarca una categoría existente
  toggleCategory(cat: Categoria): void {
    if (this.isCategorySelected(cat)) {
      this.selectedCategorias.update((list) =>
        list.filter((c) => c.nombre.toLowerCase() !== cat.nombre.toLowerCase()),
      );
    } else {
      this.selectedCategorias.update((list) => [...list, cat]);
    }
  }

  // Crea una categoría nueva y la añade a la serie
  addCustomCategory(): void {
    const nombre = this.newCatName().trim();
    const imagen = this.newCatImage().trim();
    if (!nombre) return;

    const exists = this.selectedCategorias().some(
      (c) => c.nombre.toLowerCase() === nombre.toLowerCase(),
    );
    if (!exists) {
      this.selectedCategorias.update((list) => [
        ...list,
        { nombre, imagen: imagen || 'https://placehold.co/120x120/171d31/9aa7c7?text=Cat' },
      ]);
    }
    this.newCatName.set('');
    this.newCatImage.set('');
  }

  // Envía el formulario para crear o actualizar la serie y vuelve al listado
  async onSubmit(): Promise<void> {
    this.enviado.set(true);
    if (this.serieForm.invalid || this.imagenes().length < 3 || this.selectedCategorias().length === 0) {
      this.serieForm.markAllAsTouched();
      return;
    }

    const raw = this.serieForm.getRawValue();
    const payload: SeriePayload = {
      titulo: raw.titulo.trim(),
      fechaEmision: raw.fechaEmision,
      numeroCapitulos: Number(raw.numeroCapitulos),
      sinopsis: raw.sinopsis.trim(),
      imagenes: this.imagenes(),
      categorias: this.selectedCategorias(),
    };

    try {
      const id = this.serieId();
      if (this.isEditMode() && id) {
        await this.serieService.updateMovie(id, payload);
      } else {
        await this.serieService.createSerie(payload);
      }
      await this.router.navigate(['/serie/list']);
    } catch {
      // Si falla, el error se guarda en serieService.mutationError
    }
  }

  // Borra la serie actual y vuelve al listado
  async onDelete(): Promise<void> {
    const id = this.serieId();
    if (!id) return;
    try {
      await this.serieService.deleteSerie(id);
      await this.router.navigate(['/serie/list']);
    } catch {
      // Si falla, el error se guarda en serieService.mutationError
    }
  }
}
