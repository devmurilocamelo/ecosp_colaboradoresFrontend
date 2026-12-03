/**
 * THEME · Alternância Dark/Light com persistência
 * Issue: AGL-13 · Roteiro E8
 *
 * As cores já estão prontas em css/base/tokens.css:
 * basta trocar <html data-theme="light|dark">.
 *
 * A fazer:
 * - [ ] ler STORAGE_KEYS.theme (ou prefers-color-scheme na primeira visita)
 * - [ ] botão #theme-toggle: alternar, salvar e atualizar aria-pressed
 * - [ ] adicionar .theme-transition no <body> durante a troca (transição suave)
 */

export function initTheme() {}

/** @param {'light' | 'dark'} theme */
export function setTheme(theme) {}

export function toggleTheme() {}
