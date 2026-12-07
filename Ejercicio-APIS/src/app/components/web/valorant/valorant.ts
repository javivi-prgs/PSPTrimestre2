import { Component, inject, signal } from '@angular/core';
import { ValorantService } from '../../../services/valorant-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { ApiResponseValorant } from '../../../model/valorant.model';

@Component({
  imports: [RouterLink],
  selector: 'app-valorant',
  styleUrl: './valorant.css',
  templateUrl: './valorant.html',
})
export class Valorant {
  private readonly valorantService: ValorantService = inject(ValorantService);

  resourcesCharacters = rxResource<ApiResponseValorant, unknown>({
    stream: () => this.valorantService.getAgentesValorant(),
  });
}
