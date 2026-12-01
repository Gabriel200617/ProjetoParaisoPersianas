import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Contato, ORIGENS, OrigemContato, PRODUTOS, STATUS, StatusContato } from '../modelos';
import { PainelService } from '../painel.service';
import { linkWhatsapp, tempoRelativo } from '../utilitarios';

@Component({
  selector: 'app-contatos',
  imports: [ReactiveFormsModule],
  templateUrl: './contatos.html',
  styleUrls: ['../painel-comum.css', './contatos.css'],
})
export class Contatos {
  private readonly dados = inject(PainelService);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly status = STATUS;
  protected readonly origens = ORIGENS;
  protected readonly origensLista = Object.entries(ORIGENS) as [OrigemContato, string][];
  protected readonly produtos = PRODUTOS;
  protected readonly tempoRelativo = tempoRelativo;

  protected readonly busca = signal('');
  protected readonly modalAberto = signal(false);
  protected readonly arrastandoId = signal<number | null>(null);
  protected readonly colunaAlvo = signal<StatusContato | null>(null);

  /** Contatos filtrados pela busca e agrupados por coluna do quadro. */
  protected readonly colunas = computed(() => {
    const termo = this.busca().trim().toLowerCase();
    const lista = this.dados
      .contatos()
      .filter(
        (c) =>
          !termo ||
          c.nome.toLowerCase().includes(termo) ||
          c.produto.toLowerCase().includes(termo) ||
          c.ambiente.toLowerCase().includes(termo),
      );
    return STATUS.map((s) => ({ ...s, itens: lista.filter((c) => c.status === s.id) }));
  });

  protected readonly total = computed(() => this.dados.contatos().length);

  protected readonly form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    telefone: ['', [Validators.required, Validators.pattern(/^\(?\d{2}\)?\s?9?\d{4}-?\d{4}$/)]],
    produto: [PRODUTOS[0], Validators.required],
    ambiente: [''],
    origem: ['whatsapp' as OrigemContato, Validators.required],
    observacoes: [''],
  });

  protected invalido(campo: string): boolean {
    const c = this.form.get(campo);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  protected whatsapp(c: Contato): string {
    return linkWhatsapp(
      c.telefone,
      `Olá, ${c.nome.split(' ')[0]}! Aqui é da Paraíso das Persianas. Sobre o seu pedido de ${c.produto.toLowerCase()}…`,
    );
  }

  // ---------- ações ----------
  protected mudarStatus(id: number, evento: Event): void {
    this.dados.moverContato(id, (evento.target as HTMLSelectElement).value as StatusContato);
  }

  protected remover(c: Contato): void {
    if (confirm(`Remover o contato de ${c.nome}?`)) this.dados.removerContato(c.id);
  }

  // ---------- arrastar e soltar ----------
  protected iniciarArraste(id: number, evento: DragEvent): void {
    this.arrastandoId.set(id);
    evento.dataTransfer?.setData('text/plain', String(id)); // necessário no Firefox
    if (evento.dataTransfer) evento.dataTransfer.effectAllowed = 'move';
  }

  protected sobreColuna(evento: DragEvent, status: StatusContato): void {
    evento.preventDefault(); // sem isso o navegador não permite soltar aqui
    this.colunaAlvo.set(status);
  }

  protected soltar(evento: DragEvent, status: StatusContato): void {
    evento.preventDefault();
    const id = this.arrastandoId();
    if (id !== null) this.dados.moverContato(id, status);
    this.fimDoArraste();
  }

  protected fimDoArraste(): void {
    this.arrastandoId.set(null);
    this.colunaAlvo.set(null);
  }

  // ---------- modal "novo contato" ----------
  protected abrirModal(): void {
    this.form.reset({ produto: PRODUTOS[0], origem: 'whatsapp' });
    this.modalAberto.set(true);
  }

  @HostListener('document:keydown.escape')
  protected fecharModal(): void {
    this.modalAberto.set(false);
  }

  protected salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.dados.adicionarContato(this.form.getRawValue());
    this.fecharModal();
  }
}
