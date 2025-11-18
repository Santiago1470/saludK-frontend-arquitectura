import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login').then(c => c.Login)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./auth/register/register').then(c => c.Register)
  },

  {
    path: 'dashboard',
    loadComponent: () =>
      import('./layout/main-layout/main-layout').then(c => c.MainLayout)
  },

  { path: '**', redirectTo: 'login' }
];

