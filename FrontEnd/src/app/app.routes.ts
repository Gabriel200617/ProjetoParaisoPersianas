import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { autenticadoGuard } from './pages/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Paraíso das Persianas | Persianas e Cortinas em Salvador',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
    title: 'Entrar | Paraíso das Persianas',
  },
  {
    path: 'painel',
    canActivate: [autenticadoGuard],
    loadComponent: () => import('./pages/painel/painel').then((m) => m.Painel),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'resumo' },
      {
        path: 'resumo',
        title: 'Resumo | Painel Paraíso das Persianas',
        loadComponent: () => import('./pages/painel/resumo/resumo').then((m) => m.Resumo),
      },
      {
        path: 'contatos',
        title: 'Contatos | Painel Paraíso das Persianas',
        loadComponent: () => import('./pages/painel/contatos/contatos').then((m) => m.Contatos),
      },
      {
        path: 'agenda',
        title: 'Agenda | Painel Paraíso das Persianas',
        loadComponent: () => import('./pages/painel/agenda/agenda').then((m) => m.Agenda),
      },
      {
        path: 'galeria',
        title: 'Galeria | Painel Paraíso das Persianas',
        loadComponent: () => import('./pages/painel/galeria/galeria').then((m) => m.GaleriaPainel),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
