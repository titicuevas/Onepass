import { Routes } from '@angular/router';

export const validatorRoutes: Routes = [
  {
    path: '',
    redirectTo: 'scanner',
    pathMatch: 'full'
  },
  {
    path: 'scanner',
    loadComponent: () => import('./components/scanner.component').then(m => m.ScannerComponent)
  }
];
