/** Funções pequenas de data e texto usadas pelas telas do painel. */

const pad = (n: number) => String(n).padStart(2, '0');

/** Date → 'AAAA-MM-DD' (no fuso local, sem pulos de dia). */
export function paraISO(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** 'AAAA-MM-DD' → Date (meia-noite local). */
export function deISO(iso: string): Date {
  const [a, m, d] = iso.slice(0, 10).split('-').map(Number);
  return new Date(a, m - 1, d);
}

export function hojeISO(): string {
  return paraISO(new Date());
}

export function somarDias(d: Date, dias: number): Date {
  const novo = new Date(d);
  novo.setDate(novo.getDate() + dias);
  return novo;
}

/** Segunda-feira da semana de `d`. */
export function inicioDaSemana(d: Date): Date {
  const deslocamento = (d.getDay() + 6) % 7;
  return somarDias(new Date(d.getFullYear(), d.getMonth(), d.getDate()), -deslocamento);
}

export function diaSemanaCurto(d: Date): string {
  return d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
}

export function dataLonga(d: Date): string {
  return d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
}

export function rotuloSemana(inicio: Date): string {
  const fim = somarDias(inicio, 6);
  const mesIni = inicio.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');
  const mesFim = fim.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');
  return inicio.getMonth() === fim.getMonth()
    ? `${inicio.getDate()} – ${fim.getDate()} de ${mesFim}`
    : `${inicio.getDate()} ${mesIni} – ${fim.getDate()} ${mesFim}`;
}

/** 'há 3 dias', 'ontem', 'hoje' */
export function tempoRelativo(iso: string): string {
  const dias = Math.round((deISO(hojeISO()).getTime() - deISO(iso).getTime()) / 86_400_000);
  if (dias <= 0) return 'hoje';
  if (dias === 1) return 'ontem';
  return `há ${dias} dias`;
}

/** Monta o link do WhatsApp a partir do telefone digitado (assume Brasil, DDI 55). */
export function linkWhatsapp(telefone: string, mensagem = ''): string {
  let numero = telefone.replace(/\D/g, '');
  if (!numero.startsWith('55') || numero.length < 12) numero = '55' + numero;
  const texto = mensagem ? `?text=${encodeURIComponent(mensagem)}` : '';
  return `https://wa.me/${numero}${texto}`;
}

export function linkMapa(endereco: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco)}`;
}
