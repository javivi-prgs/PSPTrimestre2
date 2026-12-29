import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { SerieService } from '../../../services/serie-service';
import { Serie } from '../../../common/models/serie.model';

@Component({
  selector: 'app-serie-list-component',
  imports: [CommonModule, RouterLink, FormsModule, NgbPaginationModule],
  templateUrl: './serie-list-component.html',
  styleUrl: './serie-list-component.css',
})
export class SerieListComponent {
  // Inyectamos el servicio que conecta con la API
  readonly serieService = inject(SerieService);

  // Variables reactivas (signals) para los filtros y la confirmación de borrado
  readonly searchTerm = signal('');
  readonly selectedCategory = signal('');
  readonly confirmDeleteId = signal<string | null>(null);

  // Lista filtrada completa según búsqueda y categoría
  readonly filteredSeries = computed<Serie[]>(() => {
    const list = this.serieService.seriesResource.value()?.results ?? [];
    const term = this.searchTerm().trim().toLowerCase();
    const cat = this.selectedCategory().trim().toLowerCase();

    return list.filter((serie) => {
      const matchesTerm =
        !term ||
        serie.titulo.toLowerCase().includes(term) ||
        serie.sinopsis?.toLowerCase().includes(term);

      const matchesCat =
        !cat ||
        serie.categorias?.some((c) => c.nombre.toLowerCase() === cat);

      return matchesTerm && matchesCat;
    });
  });

  // Series de la página actual (paginación en el frontend)
  readonly series = computed<Serie[]>(() => {
    const page = this.serieService.currentPage();
    const size = this.serieService.pageSize();
    const start = (page - 1) * size;
    return this.filteredSeries().slice(start, start + size);
  });

  // Total de páginas y array [1, 2, 3...] para pintar los botones de Bootstrap
  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredSeries().length / this.serieService.pageSize())),
  );

  readonly pages = computed(() =>
    Array.from({ length: this.totalPages() }, (_, i) => i + 1),
  );

  onFilterChange(): void {
    this.serieService.currentPage.set(1);
  }

  // Cambia de página en el paginador y sube arriba
  onPageChange(page: number): void {
    this.serieService.currentPage.set(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Muestra los botones de "Confirmar / Cancelar" en la tarjeta elegida
  requestDelete(id: string, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.confirmDeleteId.set(id);
  }

  // Oculta la confirmación sin borrar nada
  cancelDelete(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.confirmDeleteId.set(null);
  }

  // Llama al servicio para borrar la serie en la base de datos
  async confirmDelete(id: string, event: Event): Promise<void> {
    event.preventDefault();
    event.stopPropagation();
    try {
      await this.serieService.deleteSerie(id);
      this.confirmDeleteId.set(null);
    } catch {
      // Si falla, el error se guarda en serieService.mutationError
    }
  }
}
