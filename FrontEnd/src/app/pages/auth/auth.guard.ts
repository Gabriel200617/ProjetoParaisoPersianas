import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

/**
 * Protege as rotas do painel: se não houver sessão, redireciona para /login.
 *
 * ATENÇÃO: este guarda só esconde as TELAS. Quem protege os DADOS de verdade
 * é o backend (que deve recusar requisições sem token válido).
 */
export const autenticadoGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.logado() ? true : router.createUrlTree(['/login']);
};
