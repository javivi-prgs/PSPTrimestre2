import { Component, inject, input } from '@angular/core';
import { ValorantService } from '../../services/valorant-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-valorant-detail',
  styleUrl: './valorant-detail.css',
  templateUrl: './valorant-detail.html',
})
export class ValorantDetail {
  private readonly valorantService: ValorantService = inject(ValorantService);
  id = input.required<string>();

  agentResource = rxResource({
    params: () => ({ id: this.id() }),
    stream: ({ params }) => this.valorantService.getAgentById(params.id),
  });
}
