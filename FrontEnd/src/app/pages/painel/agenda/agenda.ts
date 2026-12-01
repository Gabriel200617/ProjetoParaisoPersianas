import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TIPOS_VISITA, TipoVisita, Visita } from '../modelos';
import { PainelService } from '../painel.service';
import {
  dataLonga,
  deISO,
  diaSemanaCurto,
  hojeISO,
  inicioDaSemana,
  linkMapa,
  paraISO,
  rotuloSemana,
  somarDias,
} from '../utilitarios';

@Component({
  selector: 'app-agenda',
  imports: [ReactiveFormsModule],
  templateUrl: './agenda.html',
  styleUrls: ['../painel-comum.css', './agenda.css'],
})
export class Agenda {
  private readonly dados = inject(PainelService);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly tipos = TIPOS_VISITA;
  protected readonly tiposLista = Object.entries(TIPOS_VISITA) as [TipoVisita, string][];
  protected readonly linkMapa = linkMapa;
  protected readonly hoje = hojeISO();

  protected readonly inicioSemana = signal(inicioDaSemana(new Date()));
  protected readonly diaSelecionado = signal(hojeISO());
  protected readonly modalAberto = signal(false);

  protected readonly rotuloSemana = computed(() => rotuloSemana(this.inicioSemana()));
  protected readonly tituloDia = computed(() => dataLonga(deISO(this.diaSelecionado())));

  /** Os 7 dias da semana exibida, cada um com a quantidade de visitas pendentes. */
  protected readonly dias = computed(() =>
    Array.from({ length: 7 }, (_, i) => {
      const data = somarDias(this.inicioSemana(), i);
      const iso = paraISO(data);
      return {
        iso,
        curto: diaSemanaCurto(data),
        numero: data.getDate(),
        quantidade: this.dados.visitas().filter((v) => v.data === iso && !v.concluida).length,
      };
    }),
  );

  protected readonly visitasDoDia = computed(() =>
    this.dados
      .visitas()
      .filter((v) => v.data === this.diaSelecionado())
      .sort((a, b) => a.hora.localeCompare(b.hora)),
  );

  protected readonly form = this.fb.group({
    data: [hojeISO(), Validators.required],
    hora: ['09:00', Validators.required],
    tipo: ['medicao' as TipoVisita, Validators.required],
    cliente: ['', [Validators.required, Validators.minLength(3)]],
    endereco: ['', [Validators.required, Validators.minLength(5)]],
    responsavel: ['', Validators.required],
  });

  protected invalido(campo: string): boolean {
    const c = this.form.get(campo);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  // ---------- navegação ----------
  protected mudarSemana(direcao: -1 | 1): void {
    this.inicioSemana.update((d) => somarDias(d, direcao * 7));
    this.diaSelecionado.set(paraISO(this.inicioSemana()));
  }

  protected irParaHoje(): void {
    this.inicioSemana.set(inicioDaSemana(new Date()));
    this.diaSelecionado.set(hojeISO());
  }

  // ---------- ações ----------
  protected concluir(v: Visita): void {
    this.dados.alternarConclusao(v.id);
  }

  protected remover(v: Visita): void {
    if (confirm(`Remover a visita de ${v.cliente}?`)) this.dados.removerVisita(v.id);
  }

  protected abrirModal(): void {
    this.form.reset({
      data: this.diaSelecionado(),
      hora: '09:00',
      tipo: 'medicao',
      cliente: '',
      endereco: '',
      responsavel: '',
    });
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
    const v = this.form.getRawValue();
    this.dados.adicionarVisita(v);
    // leva a agenda até o dia da visita recém-criada
    this.inicioSemana.set(inicioDaSemana(deISO(v.data)));
    this.diaSelecionado.set(v.data);
    this.fecharModal();
  }
}
