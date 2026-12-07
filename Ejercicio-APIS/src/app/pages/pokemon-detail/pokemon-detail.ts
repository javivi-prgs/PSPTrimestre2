import { Component, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { PokemonService } from '../../services/pokemon-service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-pokemon-detail',
  styleUrl: './pokemon-detail.css',
  templateUrl: './pokemon-detail.html',
})
export class PokemonDetail {
  private readonly pokemonService: PokemonService = inject(PokemonService);
  id = input.required<string>();

  pokemonResource = rxResource({
    params: () => ({ id: this.id() }),
    stream: ({ params }) => this.pokemonService.getPokemonById(params.id),
  });
}
