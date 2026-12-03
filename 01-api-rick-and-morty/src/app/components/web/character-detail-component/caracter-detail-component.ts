import { Component, inject, input } from '@angular/core';
import { RickAndMortyService } from '../../../services/rick-and-morty-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-caracter-detail-component',
  styleUrl: './caracter-detail-component.css',
  templateUrl: './caracter-detail-component.html',
})
export class CaracterDetailComponent {
  id = input.required<number>();
  private readonly rmService: RickAndMortyService = inject(RickAndMortyService);

  resourceCharacter = rxResource({
    params: () => ({ idChar: this.id() }),
    stream: ({ params }) => this.rmService.getCharacter(params.idChar),
  });
}
