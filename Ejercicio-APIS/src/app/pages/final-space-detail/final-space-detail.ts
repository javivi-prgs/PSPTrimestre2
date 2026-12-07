import { Component, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FinalSpaceService } from '../../services/final-space-service';

@Component({
  imports: [],
  selector: 'app-final-space-detail',
  styleUrl: './final-space-detail.css',
  templateUrl: './final-space-detail.html',
})
export class FinalSpaceDetail {
  private readonly finalSpaceService: FinalSpaceService = inject(FinalSpaceService);
  id = input.required<string>();

  characterResource = rxResource({
    params: () => ({ id: this.id() }),
    stream: ({ params }) => this.finalSpaceService.getCharacterById(params.id),
  });
}
