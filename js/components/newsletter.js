/**
 * COMPONENTE · Modal de Newsletter
 * Issue: AGL-20 · Roteiro E10
 *
 * A fazer:
 * - [ ] abrir #modal-newsletter após 20 s de navegação (contar depois do splash)
 * - [ ] não abrir se STORAGE_KEYS.newsletterFlag já existir
 * - [ ] fechar no X, clicando fora (backdrop) e com ESC
 * - [ ] validar o e-mail (formato) e mostrar erro em #newsletter-erro
 * - [ ] salvar em STORAGE_KEYS.newsletterList como array JSON, gravar a flag,
 *       mostrar sucesso e fechar suavemente
 */

export const NEWSLETTER_DELAY = 20000;

export function initNewsletter() {}

/** @param {string} email */
export function isValidEmail(email) {}
