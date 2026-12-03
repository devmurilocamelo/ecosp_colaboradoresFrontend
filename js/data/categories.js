/**
 * DADOS · Categorias de resíduo
 * Issue: AGL-15 · Fonte: database/schema_inicial.sql do Módulo C (GET /api/categories)
 *
 * @typedef {Object} Category
 * @property {number} id
 * @property {string} name           ex.: "Plásticos e Garrafas PET"
 * @property {'plasticos'|'papeis'|'metais'|'vidros'|'eletronicos'} slug  → usado em data-material e var(--material-<slug>)
 * @property {string} description
 * @property {number} points_per_kg  15 · 10 · 25 · 12 · 50
 * @property {string} icon_name
 *
 * A fazer:
 * - [ ] preencher com as 5 categorias do schema (mesmos ids e pontos)
 */

/** @type {Category[]} */
export const categories = [];
