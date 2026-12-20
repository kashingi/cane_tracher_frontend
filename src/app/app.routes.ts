import { Routes } from '@angular/router';
import { MainLaylout } from './layout/main-laylout/main-laylout';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: '', component: MainLaylout, canActivate: [authGuard],
    children: [
      {
        path: 'dashboard', loadChildren: () => import('./features/dashboard/dashboard.routes').then((m) => m.DASHBOARD_ROUTES)
      },
      {
        path: 'users', loadChildren: () => import('./features/users/user.routes').then((m) => m.USERS_ROUTES)
      },
      {
        path: 'field-operations', loadChildren: () => import('./features/field-operations/operations.routes').then((m) => m.FIELD_OPERATIONS_ROUTES)
      },
      {
        path: 'expenses',
        loadChildren: () => import('./features/expenses/expenses.routes').then(m => m.EXPENSES_ROUTES)
      },
      {
        path: 'revenues',
        loadChildren: () => import('./features/revenues/revenues.routes').then(m => m.REVENUES_ROUTES)
      },
      {
        path: 'plantations', loadChildren: () => import('./features/plantations/plantations.routes').then((m) => m.PLANTATIONS_ROUTES)
      }
    ]
  }
];
