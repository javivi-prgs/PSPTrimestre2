import { Component, inject, input } from '@angular/core';
import { WeaponService } from '../../services/weapon-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-weapon-detail',
  styleUrl: './weapon-detail.css',
  templateUrl: './weapon-detail.html',
})
export class WeaponDetail {
  private readonly weaponService: WeaponService = inject(WeaponService);

  id = input.required<string>();

  detailResource = rxResource({
    params: () => ({ id: this.id() }),
    stream: ({ params }) => this.weaponService.getWeaponById(params.id),
  });
}
