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
    if (this.seriesResource.hasValue()) {
      const num = this.seriesResource.value()?.info.total as number;
      return num;
    }
    return 1;
  });

  // CRUD
  //TODOS
  readonly seriesResource = httpResource<ApiResponseSeries>(() => ({
    url: environment.urlBase + '/paginated',
    params: {
      page: this.currentPage(),
      limit: this.pageSize(),
    },
  }));

  readonly categoryResource = httpResource<ApiResponseCategorias>(
    () => environment.urlBase + '/genres',
  );

  readonly availableCategoria = computed(() => this.categoryResource.value()?.data ?? []);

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
    return environment.urlBase + '/movie/' + id;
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
}
