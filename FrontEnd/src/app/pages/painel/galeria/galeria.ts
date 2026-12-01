import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { FotoGaleria } from '../modelos';
import { PainelService } from '../painel.service';

@Component({
  selector: 'app-galeria-painel',
  imports: [],
  templateUrl: './galeria.html',
  styleUrls: ['../painel-comum.css', './galeria.css'],
})
export class GaleriaPainel {
  protected readonly dados = inject(PainelService);

  protected readonly visiveis = computed(() => this.dados.fotos().filter((f) => f.visivel).length);

  /** id da foto cuja legenda está sendo editada (null = nenhuma). */
  protected readonly editandoId = signal<number | null>(null);

  /** Foto escolhida no computador, esperando a legenda para ser adicionada. */
  protected readonly novaFoto = signal<{ src: string; legenda: string } | null>(null);

  // ---------- adicionar foto ----------
  protected escolherArquivo(evento: Event): void {
    const entrada = evento.target as HTMLInputElement;
    const arquivo = entrada.files?.[0];
    if (!arquivo) return;
    // Pré-visualização local. O upload de verdade (enviar o arquivo ao servidor)
    // será feito pelo backend: veja o comentário em painel.service.ts.
    this.novaFoto.set({
      src: URL.createObjectURL(arquivo),
      legenda: arquivo.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
    });
    entrada.value = ''; // permite escolher o mesmo arquivo de novo depois
  }

  protected atualizarLegendaNova(evento: Event): void {
    const atual = this.novaFoto();
    if (atual) this.novaFoto.set({ ...atual, legenda: (evento.target as HTMLInputElement).value });
  }

  protected confirmarNovaFoto(): void {
    const foto = this.novaFoto();
    if (!foto) return;
    this.dados.adicionarFoto(foto.src, foto.legenda.trim() || 'Sem legenda');
    this.novaFoto.set(null);
  }

  @HostListener('document:keydown.escape')
  protected cancelarNovaFoto(): void {
    const foto = this.novaFoto();
    if (foto) URL.revokeObjectURL(foto.src);
    this.novaFoto.set(null);
  }

  // ---------- editar / remover ----------
  protected salvarLegenda(foto: FotoGaleria, evento: Event): void {
    this.dados.atualizarLegenda(foto.id, (evento.target as HTMLInputElement).value.trim());
  }

  protected remover(foto: FotoGaleria): void {
    if (confirm(`Remover a foto “${foto.legenda}” da galeria?`)) this.dados.removerFoto(foto.id);
  }
}
