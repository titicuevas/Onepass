import { Routes } from '@angular/router';

export const adminRoutes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'events',
    loadComponent: () => import('./components/events.component').then(m => m.EventsComponent)
  },
  {
    path: 'events/new',
    loadComponent: () => import('./components/create-event.component').then(m => m.CreateEventComponent)
  }
];
