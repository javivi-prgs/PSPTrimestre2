import { Routes } from '@angular/router';
import { Inicio } from './components/web/inicio/inicio';
import { Valorant } from './components/web/valorant/valorant';
import { Weapons } from './components/web/weapons/weapons';
import { Pokemon } from './components/web/pokemon/pokemon';
import { FinalSpace } from './components/web/final-space/final-space';
import { ErrorComponent } from './components/web/error-component/error-component';

export const routes: Routes = [
  {path: '', redirectTo:'/inicio', pathMatch: 'full'},
  {path: 'inicio', component: Inicio},
  {path: 'valorant', component: Valorant},
  {path: 'weapons', component: Weapons},
  {path: 'pokemon', component: Pokemon},
  {path: 'final-space', component: FinalSpace},
  {path: '**', component: ErrorComponent, pathMatch: 'full'},





];
