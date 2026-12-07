import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { WeaponService } from '../../../services/weapon-service';

@Component({
  selector: 'app-weapons',
  imports: [RouterLink],
  templateUrl: './weapons.html',
  styleUrl: './weapons.css',
})
export class Weapons {
  private readonly weaponService: WeaponService = inject(WeaponService);
  currentPage = signal<number>(1);

  resourcesWeapons = rxResource({
    params: () => ({ page: this.currentPage() }),
    stream: ({ params }) => this.weaponService.getWeapons(params.page,20),
  });
}
