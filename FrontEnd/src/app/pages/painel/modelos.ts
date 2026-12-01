/**
 * CONTRATO DE DADOS entre o front-end e o backend.
 *
 * Estes tipos descrevem o JSON que o front espera receber (e enviar).
 * Quando você for criar o backend, é aqui que os dois lados se encontram:
 * as tabelas/entidades do seu banco devem conseguir produzir estes formatos.
 *
 * Endpoints sugeridos (REST):
 *
 *   CONTATOS                          VISITAS                        GALERIA
 *   GET    /api/contatos              GET    /api/visitas            GET    /api/galeria
 *   POST   /api/contatos              POST   /api/visitas            POST   /api/galeria   (upload)
 *   PATCH  /api/contatos/:id          PATCH  /api/visitas/:id        PATCH  /api/galeria/:id
 *   DELETE /api/contatos/:id          DELETE /api/visitas/:id        DELETE /api/galeria/:id
 */

export type StatusContato = 'novo' | 'visita' | 'orcamento' | 'fechado' | 'perdido';
export type OrigemContato = 'whatsapp' | 'instagram' | 'site' | 'indicacao';
export type TipoVisita = 'medicao' | 'instalacao' | 'manutencao';

export interface Contato {
  id: number;
  nome: string;
  telefone: string; // com ou sem máscara; o front limpa para montar o link do WhatsApp
  produto: string;
  ambiente: string;
  origem: OrigemContato;
  status: StatusContato;
  observacoes: string;
  criadoEm: string; // ISO 8601, ex: '2026-11-21T14:30:00'
}

export interface Visita {
  id: number;
  data: string; // 'AAAA-MM-DD'
  hora: string; // 'HH:MM'
  tipo: TipoVisita;
  cliente: string;
  endereco: string;
  responsavel: string;
  concluida: boolean;
}

export interface FotoGaleria {
  id: number;
  src: string; // URL da imagem
  legenda: string;
  visivel: boolean; // se aparece ou não na landing page
}

/** Dados do formulário "novo contato" (o backend gera id, status inicial e data). */
export type NovoContato = Pick<
  Contato,
  'nome' | 'telefone' | 'produto' | 'ambiente' | 'origem' | 'observacoes'
>;
export type NovaVisita = Omit<Visita, 'id' | 'concluida'>;

// ---------- textos de apoio para a tela ----------

export const STATUS: { id: StatusContato; rotulo: string }[] = [
  { id: 'novo', rotulo: 'Novo' },
  { id: 'visita', rotulo: 'Visita agendada' },
  { id: 'orcamento', rotulo: 'Orçamento enviado' },
  { id: 'fechado', rotulo: 'Fechado' },
  { id: 'perdido', rotulo: 'Perdido' },
];

export const ORIGENS: Record<OrigemContato, string> = {
  whatsapp: 'WhatsApp',
  instagram: 'Instagram',
  site: 'Site',
  indicacao: 'Indicação',
};

export const TIPOS_VISITA: Record<TipoVisita, string> = {
  medicao: 'Medição',
  instalacao: 'Instalação',
  manutencao: 'Manutenção',
};

export const PRODUTOS = [
  'Persiana horizontal',
  'Persiana vertical',
  'Persiana rolô',
  'Persiana double vision',
  'Persiana romana',
  'Painel deslizante',
  'Cortina',
  'Rede de proteção',
  'Película / proteção UV',
  'Outro',
];
