/**
 * TELA · Recompensas + fluxo de resgate
 * Issue: AGL-19 · Roteiro E6
 *
 * A fazer:
 * - [ ] renderizar o catálogo em #recompensas-lista (template #tpl-recompensa)
 * - [ ] saldo disponível sempre visível ([data-bind="saldo"])
 * - [ ] ao clicar em "Resgatar":
 *       · saldo >= custo → debitar, atualizar a tela na hora, gerar código (utils/voucher.js),
 *         abrir #modal-voucher e registrar a saída no histórico (store)
 *       · saldo <  custo → toast amigável "Faltam X pts para este benefício"
 */

export function initRecompensas() {}

export function renderRecompensas(state) {}

/** @param {string} rewardId */
export function redeem(rewardId) {}
