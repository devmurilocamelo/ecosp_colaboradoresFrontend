/**
 * DADOS · Ecopontos
 * Issue: AGL-15 · Fonte: schema_inicial.sql + seed_teste_avaliador.sql (GET /api/ecopoints)
 *
 * @typedef {Object} Ecopoint
 * @property {number} id
 * @property {string} name             ex.: "Ecoponto Pinheiros - Marginal"
 * @property {string} address
 * @property {string} neighborhood
 * @property {string} zone             extra do front: "Zona Oeste", "Zona Leste"…
 * @property {number} latitude
 * @property {number} longitude
 * @property {string} operating_hours  ex.: "08:00 - 18:00"
 * @property {string} contact_phone
 * @property {number[]} accepted_category_ids
 *
 * A fazer:
 * - [ ] preencher com os 6 ecopontos do banco (Pinheiros, Mooca, Santana, Tatuapé, Santo Amaro, Itaquera)
 */

/** @type {Ecopoint[]} */
export const ecopoints = [];
