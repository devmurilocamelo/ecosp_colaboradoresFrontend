/**
 * TELA · Extrato de Pontos & Metas
 * Issue: AGL-18 · Roteiro E5
 *
 * A fazer:
 * - [ ] saldo acumulado em destaque, nível do cidadão (Bronze/Prata/Ouro) e meta mensal
 * - [ ] métricas: CO₂ (kg), água (L), energia (kWh), árvores — calculadas a partir do peso
 * - [ ] tabela #extrato-historico (template #tpl-historico), mais recente primeiro
 * - [ ] re-renderizar quando o store mudar (resgate entra como saída)
 */

/** Fatores de impacto por kg reciclado (combinar com o time e documentar no README) */
export const IMPACT_FACTORS = {
  co2KgPerKg: null,
  waterLPerKg: null,
  energyKwhPerKg: null,
  treesPerKgPaper: null,
};

export function initExtrato() {}

export function renderExtrato(state) {}
