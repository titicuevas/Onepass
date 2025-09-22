import { Routes } from '@angular/router';

export const publicRoutes: Routes = [
  {
    path: '',
    redirectTo: 'invitation',
    pathMatch: 'full'
  },
  {
    path: 'invitation/:code',
    loadComponent: () => import('./components/invitation.component').then(m => m.InvitationComponent)
  }
];
