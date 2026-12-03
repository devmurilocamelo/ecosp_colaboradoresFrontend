/**
 * DADOS · Cidadão e histórico de descartes
 * Issues: AGL-15 / AGL-18 · Fonte: GET /api/schedules/citizen/{email}
 *
 * @typedef {Object} HistoryItem
 * @property {string} protocol          "ECO-2026-XXXXX" (entrada) ou "VCH-XXXXXX" (resgate)
 * @property {'entrada'|'saida'} type   extra do front: saída = resgate de recompensa
 * @property {number|null} ecopoint_id
 * @property {string} ecopoint_name
 * @property {number|null} category_id
 * @property {string} category_name
 * @property {number} weight_kg
 * @property {number} ecopoints_earned  negativo para saída
 * @property {string} scheduled_date    "AAAA-MM-DD"
 * @property {'Pendente'|'Concluido'|'Cancelado'|'Saida'} status
 *
 * Regras do backend: pontos = round(weight_kg × points_per_kg);
 * itens "Cancelado" aparecem, mas não somam ao saldo.
 *
 * A fazer:
 * - [ ] preencher o cidadão (ex.: Carlos Silva · carlos@email.com) e o histórico
 */

export const citizen = {
  citizen_name: '',
  citizen_email: '',
};

/** @type {HistoryItem[]} */
export const history = [];
