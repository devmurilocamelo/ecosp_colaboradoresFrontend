/**
 * TELA · Splash Screen
 * Issue: AGL-14 · Roteiro E9
 *
 * A fazer:
 * - [ ] animar #splash-progress de 0 a 100% em EXATAMENTE 3000 ms
 *       (usar requestAnimationFrame + performance.now, não setInterval)
 * - [ ] #splash-percent sincronizado com a barra; atualizar aria-valuenow
 * - [ ] ao chegar em 100%: adicionar .is-hidden (fade-out), remover do fluxo e liberar o foco
 * - [ ] disparar um evento (ex.: 'app:ready') — a newsletter só começa a contar depois dele
 */

export const SPLASH_DURATION = 3000;

export function initSplash() {}
