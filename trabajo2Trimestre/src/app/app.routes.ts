import { Routes } from '@angular/router';
import { HomeComponent } from './components/web/home-component/home-component';
import { SerieListComponent } from './components/web/serie-list-component/serie-list-component';
import { SerieDetailComponent } from './components/web/serie-detail-component/serie-detail-component';
import { ErrorComponent } from './components/web/error-component/error-component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: HomeComponent,
  },
  {
    path: 'serie/list',
    component: SerieListComponent,
  },
  {
    path: 'serie/detail/:id',
    component: SerieDetailComponent,
  },
  {
    path: 'serie/new',
    component: SerieDetailComponent,
  },
  {
    path: '**',
    component: ErrorComponent,
  },
];
