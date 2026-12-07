import { Component, inject, signal } from '@angular/core';
import { PokemonService } from '../../../services/pokemon-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-pokemon',
  styleUrl: './pokemon.css',
  templateUrl: './pokemon.html',
})
export class Pokemon {
  private readonly pokemonService: PokemonService = inject(PokemonService);
  currentPage = signal<number>(1);

  resourcesPokemon = rxResource({
    params: () => ({ page: this.currentPage() }),
    stream: ({ params }) => this.pokemonService.getPokemons(params.page, 20),
  });
}
