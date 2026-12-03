/**
 * COMPONENTES · Renderização dos cards a partir dos <template> do index.html
 * Issues: AGL-16 / AGL-17 / AGL-18 / AGL-19
 *
 * Cada função clona o template, preenche e devolve o elemento (não insere na página).
 *
 * A fazer:
 * - [ ] renderEcopointCard  → #tpl-ecoponto (nome, zona, endereço, horário, telefone, badges, status)
 * - [ ] renderRewardCard    → #tpl-recompensa (estado .is-insufficient quando custo > saldo)
 * - [ ] renderMetricCard    → #tpl-metrica
 * - [ ] renderHistoryRow    → #tpl-historico
 */

export function renderEcopointCard(ecopoint) {}

export function renderRewardCard(reward, saldo) {}

export function renderMetricCard(metric) {}

export function renderHistoryRow(item) {}
