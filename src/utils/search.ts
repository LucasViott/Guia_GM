/**
 * Utilitário de busca dos filtros das abas.
 * Ignora acentos e maiúsculas/minúsculas ("negociacao" encontra "Negociação").
 */

/** Remove acentos e converte para minúsculas. */
export const normalizeText = (text: string): string =>
  text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
