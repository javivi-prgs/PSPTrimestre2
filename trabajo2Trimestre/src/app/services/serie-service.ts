import { computed, inject, Service, signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import {
  ApiResponseCategorias,
  ApiResponseSerie,
  ApiResponseSeries, SeriePayload,
} from '../common/models/serie.model';
import { environment } from '../environment/envioronment';
import { firstValueFrom } from 'rxjs';

@Service()
export class SerieService {
  private readonly httpClient: HttpClient = inject(HttpClient);

  readonly currentPage = signal(1);
  readonly pageSize = signal(10);

  readonly selectedSerieId = signal<string | null>(null);

  readonly isMutating = signal(false);
  readonly mutationError = signal<string | null>(null);

  readonly totalSeries = computed<number>(() => {
    return this.seriesResource.value()?.results?.length ?? 0;
  });

  // CRUD
  // TODOS
  readonly seriesResource = httpResource<ApiResponseSeries>(() => environment.urlBase);

  readonly categoryResource = httpResource<ApiResponseCategorias>(
    () => environment.urlBase + '/categories',
  );

  readonly availableCategoria = computed(() => this.categoryResource.value()?.results ?? []);

  constructor() {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        this.reloadAll();
      }
    });
  }

  private reloadAll() {
    this.seriesResource.reload();
    this.categoryResource.reload();
  }

  setSelectedSerieId(serieId: string | null): void {
    this.selectedSerieId.set(serieId);
  }

  // GET ONE SERIE
  readonly movieDetailResource = httpResource<ApiResponseSerie>(() => {
    const id = this.selectedSerieId();
    if (!id || id === 'new') {
      return undefined;
    }
    return environment.urlBase + '/serie/' + id;
  });

  //CREATE SERIE (POST)
  async createSerie(payload: SeriePayload) {
    this.isMutating.set(true);
    this.mutationError.set(null);

    try {
      const data = await firstValueFrom(this.httpClient.post(environment.urlBase, payload));
      console.log(data);
      this.reloadAll();
    } catch (error: any) {
      this.mutationError.set(error.message);
      throw error;
    } finally {
      this.isMutating.set(false);
    }
  }

  // UPDATE MOVIE
  async updateMovie(id: string, payload: SeriePayload) {
    this.isMutating.set(true);
    this.mutationError.set(null);

    try {
      const data = await firstValueFrom(
        this.httpClient.put(environment.urlBase + '/update/' + id, payload),
      );
      console.log(data);
      this.reloadAll();
    } catch (error: any) {
      this.mutationError.set(error.message);
      throw error;
    } finally {
      this.isMutating.set(false);
    }
  }

  // DELETE MOVIE
  async deleteSerie(id: string) {
    this.isMutating.set(true);
    this.mutationError.set(null);

    try {
      const data = await firstValueFrom(
        this.httpClient.delete(environment.urlBase + '/delete/' + id),
      );
      console.log(data);
      this.reloadAll();
    } catch (error: any) {
      this.mutationError.set(error.message);
      throw error;
    } finally {
      this.isMutating.set(false);
    }
  }

  readonly searchQuery = signal<string>('');

  readonly searchResource = httpResource<ApiResponseSeries>(() => {
    const q = this.searchQuery().trim();
    if (!q) {
      return undefined;
    }
    return `${environment.urlBase}/search?q=${encodeURIComponent(q)}`;
  });

  setSearchQuery(query: string): void {
    this.searchQuery.set(query);
  }
}
