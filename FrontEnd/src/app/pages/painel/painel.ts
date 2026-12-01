import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-painel',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './painel.html',
  styleUrl: './painel.css',
})
export class Painel {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly menuAberto = signal(false);
  protected readonly usuario = this.auth.usuario;

  protected readonly inicial = computed(() => (this.usuario()?.nome ?? '?').charAt(0).toUpperCase());

  protected readonly itens = [
    { rota: 'resumo', rotulo: 'Resumo' },
    { rota: 'contatos', rotulo: 'Contatos' },
    { rota: 'agenda', rotulo: 'Agenda' },
    { rota: 'galeria', rotulo: 'Galeria do site' },
  ];

  protected sair(): void {
    this.auth.sair();
    this.router.navigateByUrl('/login');
  }

  @HostListener('document:keydown.escape')
  protected fecharMenu(): void {
    this.menuAberto.set(false);
  }
}
