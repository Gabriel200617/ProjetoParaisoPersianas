/**
 * Configuração da camada de API.
 *
 * USAR_DADOS_FALSOS = true  -> o front funciona sozinho, com respostas simuladas.
 * USAR_DADOS_FALSOS = false -> as chamadas vão para o backend Spring Boot.
 */
export const API_CONFIG = {
  /** Endereço do backend (server.port=8080 no application.properties). */
  urlBase: 'http://localhost:8080',
  usarDadosFalsos: true,
  /** Atraso das respostas simuladas, em milissegundos. */
  atrasoSimulado: 600,
};
