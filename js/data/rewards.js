/**
 * DADOS · Catálogo de recompensas
 * Issues: AGL-15 / AGL-19 · Figma: "Desktop / 04 Recompensas"
 *
 * @typedef {Object} Reward
 * @property {string} id         ex.: "VCH-02"
 * @property {string} category   Tributos · Mobilidade · Alimentação · Natureza · Casa · Consumo
 * @property {string} title
 * @property {string} description
 * @property {number} cost       custo em EcoPoints
 * @property {string} icon       id do símbolo em assets/icons/sprite.svg
 *
 * A fazer:
 * - [ ] IPTU Verde, Bilhete Único, Feira Orgânica, Muda Nativa, Kit Composteira, Ecobag
 *       (pelo menos um com custo MAIOR que o saldo inicial, para testar o saldo insuficiente)
 */

/** @type {Reward[]} */
export const rewards = [];
