import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, delay, of, throwError } from 'rxjs';
import { API_CONFIG } from './api.config';

/*
 * Tipos IGUAIS aos DTOs do backend (com.paraiso.dashboard.dto).
 * Os nomes dos campos ficam em inglês porque o JSON do Spring usa os nomes dos records.
 */

/** UserRequestDTO -> POST /user */
export interface CadastroUsuarioRequest {
  name: string;
  email: string;
  password: string; // mínimo 8 caracteres (UserService.TAMANHO_MINIMO_SENHA)
}

/** LoginRequestDTO -> POST /user/login (o backend só usa email e password) */
export interface LoginRequest {
  name?: string;
  email: string;
  password: string;
}

/** UserResponseDTO -> resposta de /user, /user/login e /user/{id} */
export interface UsuarioResponse {
  id: number;
  name: string;
  email: string;
}

/**
 * Única porta de entrada do front para os endpoints de usuário.
 * As telas e o AuthService conversam só com esta classe.
 *
 * O login do backend usa HttpSession (cookie JSESSIONID), por isso as chamadas
 * vão com withCredentials: true.
 */
@Injectable({ providedIn: 'root' })
export class UsuarioApi {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_CONFIG.urlBase}/user`;
  private readonly opcoes = { withCredentials: true };

  login(dados: LoginRequest): Observable<UsuarioResponse> {
    if (API_CONFIG.usarDadosFalsos) {
      return this.simular({ id: 1, name: dados.email.split('@')[0], email: dados.email });
    }
    return this.http
      .post<UsuarioResponse>(`${this.url}/login`, dados, this.opcoes)
      .pipe(catchError(tratarErro));
  }

  cadastrar(dados: CadastroUsuarioRequest): Observable<UsuarioResponse> {
    if (API_CONFIG.usarDadosFalsos) {
      return this.simular({ id: 2, name: dados.name, email: dados.email.trim().toLowerCase() });
    }
    return this.http
      .post<UsuarioResponse>(this.url, dados, this.opcoes)
      .pipe(catchError(tratarErro));
  }

  /** GET /user/{id}: o backend devolve Optional, então pode vir null. */
  buscarPorId(id: number): Observable<UsuarioResponse | null> {
    if (API_CONFIG.usarDadosFalsos) {
      return this.simular({ id, name: 'Usuário exemplo', email: 'exemplo@paraiso.com' });
    }
    return this.http
      .get<UsuarioResponse | null>(`${this.url}/${id}`, this.opcoes)
      .pipe(catchError(tratarErro));
  }

  private simular<T>(valor: T): Observable<T> {
    return of(valor).pipe(delay(API_CONFIG.atrasoSimulado));
  }
}

/**
 * Converte o erro HTTP numa mensagem para a tela.
 * Hoje o backend lança IllegalArgumentException sem @ControllerAdvice, então
 * chega um 500 sem texto útil; quando houver um handler devolvendo
 * { "mensagem": "..." }, essa mensagem aparece aqui automaticamente.
 */
function tratarErro(e: HttpErrorResponse): Observable<never> {
  const doBackend = typeof e.error === 'object' && e.error?.mensagem;
  const mensagem =
    doBackend ||
    (e.status === 0
      ? 'Não foi possível falar com o servidor.'
      : e.status === 401 || e.status === 403
        ? 'Acesso negado.'
        : 'Nome/e-mail ou senha inválidos.');
  return throwError(() => new Error(mensagem));
}
