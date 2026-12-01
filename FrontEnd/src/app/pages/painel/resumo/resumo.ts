import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../auth/auth.service';
import { ORIGENS, TIPOS_VISITA } from '../modelos';
import { PainelService } from '../painel.service';
import { dataLonga, deISO, hojeISO, tempoRelativo } from '../utilitarios';

@Component({
  selector: 'app-resumo',
  imports: [RouterLink],
  templateUrl: './resumo.html',
  styleUrls: ['../painel-comum.css', './resumo.css'],
})
export class Resumo {
  protected readonly dados = inject(PainelService);
  private readonly auth = inject(AuthService);

  protected readonly origens = ORIGENS;
  protected readonly tipos = TIPOS_VISITA;
  protected readonly tempoRelativo = tempoRelativo;

  protected readonly nome = computed(() => this.auth.usuario()?.nome ?? 'equipe');
  protected readonly hoje = dataLonga(new Date());

  protected readonly cores: Record<string, string> = {
    novo: 'var(--st-novo)',
    visita: 'var(--st-visita)',
    orcamento: 'var(--st-orcamento)',
    fechado: 'var(--st-fechado)',
    perdido: 'var(--st-perdido)',
  };

  protected rotuloDia(iso: string): string {
    if (iso === hojeISO()) return 'Hoje';
    const dias = Math.round((deISO(iso).getTime() - deISO(hojeISO()).getTime()) / 86_400_000);
    if (dias === 1) return 'Amanhã';
    return deISO(iso).toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric' });
  }
}
