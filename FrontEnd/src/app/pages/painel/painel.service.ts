import { Injectable, computed, signal } from '@angular/core';
import { contatosExemplo, fotosExemplo, visitasExemplo } from './dados-exemplo';
import {
  Contato,
  FotoGaleria,
  NovaVisita,
  NovoContato,
  STATUS,
  StatusContato,
  Visita,
} from './modelos';
import { hojeISO, paraISO, somarDias } from './utilitarios';

/**
 * Guarda e manipula os dados do painel.
 *
 * HOJE: tudo fica na memória do navegador (some ao recarregar a página).
 *
 * QUANDO O BACKEND EXISTIR: injete o HttpClient aqui e troque o corpo de cada
 * método por uma chamada à API. As telas não precisam mudar, porque elas só
 * conversam com este serviço. Exemplo para `moverContato`:
 *
 *   moverContato(id: number, status: StatusContato) {
 *     this.http.patch<Contato>(`/api/contatos/${id}`, { status }).subscribe((c) =>
 *       this._contatos.update((lista) => lista.map((x) => (x.id === id ? c : x))),
 *     );
 *   }
 *
 * E o carregamento inicial (no constructor):
 *
 *   this.http.get<Contato[]>('/api/contatos').subscribe((l) => this._contatos.set(l));
 *
 * (Para usar o HttpClient, adicione provideHttpClient() em app.config.ts.)
 */
@Injectable({ providedIn: 'root' })
export class PainelService {
  private proximoId = 1000;

  // ===================== CONTATOS =====================
  private readonly _contatos = signal<Contato[]>(contatosExemplo());
  readonly contatos = this._contatos.asReadonly();

  moverContato(id: number, status: StatusContato): void {
    this._contatos.update((lista) => lista.map((c) => (c.id === id ? { ...c, status } : c)));
  }

  adicionarContato(dados: NovoContato): void {
    const novo: Contato = {
      ...dados,
      id: this.proximoId++,
      status: 'novo',
      criadoEm: new Date().toISOString(),
    };
    this._contatos.update((lista) => [novo, ...lista]);
  }

  removerContato(id: number): void {
    this._contatos.update((lista) => lista.filter((c) => c.id !== id));
  }

  // ===================== VISITAS =====================
  private readonly _visitas = signal<Visita[]>(visitasExemplo());
  readonly visitas = this._visitas.asReadonly();

  adicionarVisita(dados: NovaVisita): void {
    const nova: Visita = { ...dados, id: this.proximoId++, concluida: false };
    this._visitas.update((lista) => [...lista, nova]);
  }

  alternarConclusao(id: number): void {
    this._visitas.update((lista) =>
      lista.map((v) => (v.id === id ? { ...v, concluida: !v.concluida } : v)),
    );
  }

  removerVisita(id: number): void {
    this._visitas.update((lista) => lista.filter((v) => v.id !== id));
  }

  // ===================== GALERIA =====================
  private readonly _fotos = signal<FotoGaleria[]>(fotosExemplo());
  readonly fotos = this._fotos.asReadonly();

  adicionarFoto(src: string, legenda: string): void {
    const foto: FotoGaleria = { id: this.proximoId++, src, legenda, visivel: true };
    this._fotos.update((lista) => [foto, ...lista]);
  }

  alternarVisivel(id: number): void {
    this._fotos.update((lista) => lista.map((f) => (f.id === id ? { ...f, visivel: !f.visivel } : f)));
  }

  atualizarLegenda(id: number, legenda: string): void {
    this._fotos.update((lista) => lista.map((f) => (f.id === id ? { ...f, legenda } : f)));
  }

  removerFoto(id: number): void {
    this._fotos.update((lista) => lista.filter((f) => f.id !== id));
  }

  // ===================== DADOS DERIVADOS (resumo) =====================
  readonly totalPorStatus = computed(() => {
    const itens = STATUS.map((s) => ({
      ...s,
      quantidade: this._contatos().filter((c) => c.status === s.id).length,
    }));
    const maior = Math.max(1, ...itens.map((i) => i.quantidade));
    // a largura da barra é relativa ao maior grupo (o maior sempre preenche 100%)
    return itens.map((i) => ({ ...i, percentual: Math.round((i.quantidade / maior) * 100) }));
  });

  readonly contagem = computed(() => {
    const por = (s: StatusContato) => this._contatos().filter((c) => c.status === s).length;
    const hoje = hojeISO();
    const fim = paraISO(somarDias(new Date(), 6));
    return {
      novos: por('novo'),
      orcamentos: por('orcamento'),
      fechados: por('fechado'),
      visitasSemana: this._visitas().filter((v) => !v.concluida && v.data >= hoje && v.data <= fim)
        .length,
    };
  });

  readonly proximasVisitas = computed(() => {
    const hoje = hojeISO();
    return this._visitas()
      .filter((v) => !v.concluida && v.data >= hoje)
      .sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora))
      .slice(0, 4);
  });

  readonly contatosRecentes = computed(() =>
    [...this._contatos()]
      .filter((c) => c.status === 'novo')
      .sort((a, b) => new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime())
      .slice(0, 4),
  );
}
