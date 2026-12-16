import { Routes } from '@angular/router';
import { MainLaylout } from './layout/main-laylout/main-laylout';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  { path: '', component: MainLaylout, canActivate: [authGuard] }
];
