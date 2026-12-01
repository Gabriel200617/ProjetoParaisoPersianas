import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // O painel depende de login (sessão guardada no navegador), então não faz
  // sentido gerar o HTML dele no build: ele é montado só no navegador.
  { path: 'painel', renderMode: RenderMode.Client },
  { path: 'painel/**', renderMode: RenderMode.Client },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
