/**
 * ROUTER · Navegação SPA
 * Issue: AGL-12 · Roteiro E3 (navegação sem recarregar, links ativos sincronizados)
 *
 * Telas: <section class="screen" data-screen="inicio|ecopontos|extrato|recompensas">
 * Links: qualquer elemento com [data-route="..."] (header, bottom nav, CTAs)
 *
 * A fazer:
 * - [ ] ler location.hash (#inicio por padrão) e mostrar só a tela correspondente (.is-active)
 * - [ ] ouvir 'hashchange' e cliques em [data-route]
 * - [ ] marcar o link ativo no header E na bottom nav (classe .is-active + aria-current="page")
 * - [ ] levar o foco para o <h1> da tela nova e rolar para o topo
 * - [ ] avisar as telas que mudou (ex.: CustomEvent 'screen:change') para re-renderizar
 */

export const SCREENS = ['inicio', 'ecopontos', 'extrato', 'recompensas'];

export function initRouter() {}

/** @param {string} screen um dos valores de SCREENS */
export function navigateTo(screen) {}
