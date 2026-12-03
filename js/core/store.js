/**
 * STORE · Estado compartilhado da aplicação
 * Issues: AGL-15 (dados) / AGL-18 (extrato) / AGL-19 (resgate)
 *
 * Única fonte da verdade para saldo e histórico. Quando o resgate debita pontos,
 * o extrato, o header e a tela de recompensas precisam atualizar juntos (Roteiro E6).
 *
 * Formato do estado (campos iguais aos de GET /api/schedules/citizen/{email}):
 * {
 *   citizen_name: string,
 *   citizen_email: string,
 *   saldo: number,                 // total_ecopoints − resgates
 *   total_weight_recycled_kg: number,
 *   history: Array<HistoryItem>,   // ver js/data/history.js
 *   activeFilter: 'todos' | slug,  // filtro da tela Ecopontos
 * }
 *
 * A fazer:
 * - [ ] carregar os dados iniciais de js/data/*
 * - [ ] getState / setState / subscribe (quem ouve re-renderiza)
 * - [ ] addHistoryItem() para registrar a saída de um resgate
 */

export function getState() {}

export function setState(partial) {}

/** @param {(state: object) => void} listener */
export function subscribe(listener) {}
