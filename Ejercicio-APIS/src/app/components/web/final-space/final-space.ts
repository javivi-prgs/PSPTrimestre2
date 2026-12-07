import { Component, inject } from '@angular/core';
import { ValorantService } from '../../../services/valorant-service';
import { FinalSpaceService } from '../../../services/final-space-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { ApiResponseValorant } from '../../../model/valorant.model';
import { ApiResponseFinalSpace } from '../../../model/finalspace.model';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-final-space',
  styleUrl: './final-space.css',
  templateUrl: './final-space.html',
})
export class FinalSpace {
  private readonly finalSpaceService: FinalSpaceService = inject(FinalSpaceService);

  resourcesCharacters = rxResource<ApiResponseFinalSpace, unknown>({
    stream: () => this.finalSpaceService.getFinalSpace(),
  });
}
