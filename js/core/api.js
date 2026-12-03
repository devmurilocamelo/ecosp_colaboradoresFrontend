/**
 * API · Integração opcional com o backend do Módulo C (EcoSP Core API)
 * Repositório: devmurilocamelo/ecosp_projetoColaboradores
 *
 * A prova do Módulo E aceita dados mock (js/data/*). Este arquivo existe para,
 * se o time quiser, trocar o mock pela API real sem mexer nas telas.
 *
 * Rotas disponíveis:
 *   GET  /api/categories
 *   GET  /api/ecopoints?category_id=&neighborhood=
 *   POST /api/schedules
 *   GET  /api/schedules/citizen/{email}
 * Erros: { error: string, details?: { campo: mensagem } } — 422 traz details.
 *
 * A fazer:
 * - [ ] função request(path, options) que lança { status, ...body } quando !res.ok
 * - [ ] fallback para os dados mock quando a API não responder
 */

export const API_BASE = 'http://localhost/XXX_modulo_c/api';

export function request(path, options) {}

export function getCategories() {}

export function getEcopoints(filters) {}

export function getCitizenHistory(email) {}
