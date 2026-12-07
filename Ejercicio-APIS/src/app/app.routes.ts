import { Routes } from '@angular/router';
import { Inicio } from './components/web/inicio/inicio';
import { Valorant } from './components/web/valorant/valorant';
import { Weapons } from './components/web/weapons/weapons';
import { Pokemon } from './components/web/pokemon/pokemon';
import { FinalSpace } from './components/web/final-space/final-space';
import { ErrorComponent } from './components/web/error-component/error-component';

export const routes: Routes = [
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  { path: 'inicio', component: Inicio },
  { path: 'valorant', component: Valorant },
  { path: 'weapons', component: Weapons },
  { path: 'pokemon', component: Pokemon },
  { path: 'final-space', component: FinalSpace },

  {
    path: 'valorant/detail/:id',
    loadComponent: () =>
      import('./pages/valorant-detail/valorant-detail').then((m) => m.ValorantDetail),
  },
  {
    path: 'weapons/detail/:id',
    loadComponent: () => import('./pages/weapon-detail/weapon-detail').then((m) => m.WeaponDetail),
  },
  {
    path: 'pokemon/detail/:id',
    loadComponent: () =>
      import('./pages/pokemon-detail/pokemon-detail').then((m) => m.PokemonDetail),
  },
  {
    path: 'final-space/detail/:id',
    loadComponent: () =>
      import('./pages/final-space-detail/final-space-detail').then((m) => m.FinalSpaceDetail),
  },

  { path: '**', component: ErrorComponent, pathMatch: 'full' },
];
