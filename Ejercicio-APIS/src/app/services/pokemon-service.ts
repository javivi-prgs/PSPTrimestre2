import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ApiResponsePokemon, Pokemon } from '../model/pokemon.model';
import { enviorment } from '../enviorments/enviorment';

@Service()
export class PokemonService {
  private readonly httpClient: HttpClient = inject(HttpClient);

  getPokemons(pagina: number, tamanoPagina: number): Observable<ApiResponsePokemon> {
    const url = `${enviorment.URLPokemon}?page=${pagina}&pageSize=${tamanoPagina}`;
    return this.httpClient.get<ApiResponsePokemon>(url);
  }

  getPokemonById(id: string): Observable<Pokemon> {
    return this.httpClient
      .get<{ data: Pokemon }>(`${enviorment.URLPokemon}/${id}`)
      .pipe(map((resp) => resp.data));
  }
}
