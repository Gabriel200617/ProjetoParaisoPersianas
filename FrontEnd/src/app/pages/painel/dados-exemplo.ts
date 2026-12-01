/**
 * DADOS FALSOS, só para as telas parecerem "vivas" enquanto o backend não existe.
 * Quando a API estiver pronta, este arquivo inteiro pode ser apagado.
 * As datas são calculadas a partir de hoje para a agenda nunca ficar vazia.
 */
import { Contato, FotoGaleria, Visita } from './modelos';
import { paraISO, somarDias } from './utilitarios';

const hoje = new Date();
const dia = (offset: number) => paraISO(somarDias(hoje, offset));
const quando = (offset: number, hora = '10:00') => `${dia(offset)}T${hora}:00`;

export function contatosExemplo(): Contato[] {
  return [
    { id: 1, nome: 'Mariana Souza', telefone: '(71) 99999-0101', produto: 'Persiana double vision', ambiente: 'Sala de estar', origem: 'instagram', status: 'novo', observacoes: 'Viu a foto da sala no Instagram. Quer duas janelas de 2,40 m.', criadoEm: quando(0, '09:12') },
    { id: 2, nome: 'Carlos Menezes', telefone: '(71) 99999-0102', produto: 'Cortina', ambiente: 'Quarto casal', origem: 'whatsapp', status: 'novo', observacoes: 'Prefere tecido blackout.', criadoEm: quando(-1, '16:40') },
    { id: 3, nome: 'Ana Beatriz Lima', telefone: '(71) 99999-0103', produto: 'Rede de proteção', ambiente: 'Varanda', origem: 'indicacao', status: 'visita', observacoes: 'Apartamento 8º andar, tem gato.', criadoEm: quando(-3) },
    { id: 4, nome: 'Escritório Vale & Costa', telefone: '(71) 3333-0104', produto: 'Persiana horizontal', ambiente: 'Sala de reunião', origem: 'site', status: 'visita', observacoes: '6 janelas. Pedir planta com as medidas.', criadoEm: quando(-4) },
    { id: 5, nome: 'Roberto Almeida', telefone: '(71) 99999-0105', produto: 'Persiana vertical', ambiente: 'Corredor', origem: 'whatsapp', status: 'orcamento', observacoes: 'Orçamento enviado, aguardando resposta.', criadoEm: quando(-6) },
    { id: 6, nome: 'Fernanda Rocha', telefone: '(71) 99999-0106', produto: 'Persiana rolô', ambiente: 'Cozinha', origem: 'instagram', status: 'orcamento', observacoes: 'Comparando com outra loja.', criadoEm: quando(-8) },
    { id: 7, nome: 'Paulo Henrique', telefone: '(71) 99999-0107', produto: 'Painel deslizante', ambiente: 'Quarto infantil', origem: 'indicacao', status: 'fechado', observacoes: 'Instalação combinada para a próxima semana.', criadoEm: quando(-12) },
    { id: 8, nome: 'Luciana Pires', telefone: '(71) 99999-0108', produto: 'Película / proteção UV', ambiente: 'Home office', origem: 'whatsapp', status: 'fechado', observacoes: '', criadoEm: quando(-15) },
    { id: 9, nome: 'Marcos Tavares', telefone: '(71) 99999-0109', produto: 'Cortina', ambiente: 'Sala de jantar', origem: 'site', status: 'perdido', observacoes: 'Achou o prazo longo demais.', criadoEm: quando(-20) },
  ];
}

export function visitasExemplo(): Visita[] {
  return [
    { id: 1, data: dia(-1), hora: '15:00', tipo: 'medicao', cliente: 'Roberto Almeida', endereco: 'Av. Tancredo Neves, 1000 - Caminho das Árvores, Salvador', responsavel: 'Jorge', concluida: true },
    { id: 2, data: dia(0), hora: '09:00', tipo: 'medicao', cliente: 'Ana Beatriz Lima', endereco: 'Rua Alceu Amoroso Lima, 500 - Caminho das Árvores, Salvador', responsavel: 'Jorge', concluida: false },
    { id: 3, data: dia(0), hora: '14:30', tipo: 'instalacao', cliente: 'Luciana Pires', endereco: 'Av. Paulo VI, 200 - Pituba, Salvador', responsavel: 'Daniel', concluida: false },
    { id: 4, data: dia(1), hora: '10:00', tipo: 'medicao', cliente: 'Escritório Vale & Costa', endereco: 'Av. Antônio Carlos Magalhães, 700 - Itaigara, Salvador', responsavel: 'Jorge', concluida: false },
    { id: 5, data: dia(2), hora: '08:30', tipo: 'instalacao', cliente: 'Paulo Henrique', endereco: 'Rua Marquês de Leão, 80 - Barra, Salvador', responsavel: 'Daniel', concluida: false },
    { id: 6, data: dia(2), hora: '16:00', tipo: 'manutencao', cliente: 'Dona Célia', endereco: 'Rua da Paciência, 45 - Rio Vermelho, Salvador', responsavel: 'Daniel', concluida: false },
    { id: 7, data: dia(4), hora: '11:00', tipo: 'medicao', cliente: 'Fernanda Rocha', endereco: 'Av. Oceânica, 1500 - Ondina, Salvador', responsavel: 'Jorge', concluida: false },
  ];
}

export function fotosExemplo(): FotoGaleria[] {
  const base: [string, string, boolean][] = [
    ['galeria-01', 'Cortina de tecido leve — sala de estar', true],
    ['galeria-02', 'Cortina sob medida — sala', true],
    ['galeria-03', 'Painel deslizante — quarto', true],
    ['galeria-04', 'Persiana rolô — cozinha e varanda', true],
    ['galeria-05', 'Persiana vertical — corredor', true],
    ['galeria-06', 'Varanda integrada — sala de jantar', false],
    ['galeria-07', 'Persiana de faixas — sala de estar', true],
    ['galeria-08', 'Persiana de faixas — sala de jantar', true],
    ['galeria-09', 'Persiana vertical — sala de estar', true],
  ];
  return base.map(([arquivo, legenda, visivel], i) => ({
    id: i + 1,
    src: `assets/${arquivo}.webp`,
    legenda,
    visivel,
  }));
}
