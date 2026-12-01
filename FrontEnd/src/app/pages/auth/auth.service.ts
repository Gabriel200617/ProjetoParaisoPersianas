import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { UsuarioApi } from '../../api/usuario.api';

/** Usuário logado, no formato usado pelas telas (vem do UserResponseDTO). */
export interface Usuario {
  id: number;
  nome: string;
  email: string;
}

export interface DadosLogin {
  email: string;
  senha: string;
}

const CHAVE_SESSAO = 'paraiso.sessao';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(UsuarioApi);
  private readonly ehNavegador = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly _usuario = signal<Usuario | null>(this.lerSessao());
  readonly usuario = this._usuario.asReadonly();
  readonly logado = computed(() => this._usuario() !== null);

  /** Chama POST /user/login (ou a simulação, conforme API_CONFIG). Lança Error com mensagem em caso de falha. */
  async entrar(dados: DadosLogin): Promise<void> {
    const resposta = await firstValueFrom(
      this.api.login({ email: dados.email.trim().toLowerCase(), password: dados.senha }),
    );
    this.iniciarSessao({ id: resposta.id, nome: resposta.name, email: resposta.email });
  }

  sair(): void {
    this._usuario.set(null);
    if (this.ehNavegador) localStorage.removeItem(CHAVE_SESSAO);
  }

  private iniciarSessao(usuario: Usuario): void {
    this._usuario.set(usuario);
    if (this.ehNavegador) localStorage.setItem(CHAVE_SESSAO, JSON.stringify(usuario));
  }

  private lerSessao(): Usuario | null {
    if (!this.ehNavegador) return null;
    try {
      const bruto = localStorage.getItem(CHAVE_SESSAO);
      return bruto ? (JSON.parse(bruto) as Usuario) : null;
    } catch {
      return null;
    }
  }
}
