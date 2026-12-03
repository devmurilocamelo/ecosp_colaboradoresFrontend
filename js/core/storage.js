/**
 * STORAGE · Acesso ao localStorage
 * Issues: AGL-13 (tema) / AGL-20 (newsletter)
 *
 * Chaves combinadas com o time (não mudar sem avisar):
 *   ecosp-theme             → "light" | "dark"
 *   ecosp_newsletter        → JSON: [{ email: string, data: string ISO }]
 *   ecosp_newsletter_inscrito → "true" (impede reabrir o modal)
 *
 * A fazer:
 * - [ ] getItem / setItem com try/catch (navegação privada pode bloquear)
 * - [ ] getJSON / setJSON para a lista da newsletter
 */

export const STORAGE_KEYS = {
  theme: 'ecosp-theme',
  newsletterList: 'ecosp_newsletter',
  newsletterFlag: 'ecosp_newsletter_inscrito',
};

export function getItem(key) {}

export function setItem(key, value) {}

export function getJSON(key, fallback) {}

export function setJSON(key, value) {}
