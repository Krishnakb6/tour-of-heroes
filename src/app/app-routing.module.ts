import { Routes } from '@angular/router';
import { HeroesComponent } from './heroes/heroes';
import { HeroDetailComponent } from './hero-detail/hero-detail';
import { DashboardComponent } from './dashboard/dashboard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'heroes', component: HeroesComponent },
  { path: 'heroes/:id', component: HeroDetailComponent },
];
