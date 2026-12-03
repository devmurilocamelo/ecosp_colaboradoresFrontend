/**
 * EcoSP Totem & App — Módulo E
 * Ponto de entrada do JavaScript (carregado como módulo em index.html).
 *
 * Aqui só se IMPORTA e se CHAMA o init de cada parte, na ordem abaixo.
 * A lógica de cada parte fica no próprio arquivo — cada um tem a sua issue.
 */

import { initTheme } from './core/theme.js';
import { initRouter } from './core/router.js';
import { initSplash } from './screens/splash.js';
import { initInicio } from './screens/inicio.js';
import { initEcopontos } from './screens/ecopontos.js';
import { initExtrato } from './screens/extrato.js';
import { initRecompensas } from './screens/recompensas.js';
import { initNewsletter } from './components/newsletter.js';
import { initReveal } from './utils/reveal.js';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();        // AGL-13 · aplica tema salvo + botão ☀/☾
  initRouter();       // AGL-12 · troca de telas sem recarregar
  initInicio();       // AGL-16
  initEcopontos();    // AGL-17
  initExtrato();      // AGL-18
  initRecompensas();  // AGL-19
  initReveal();       // AGL-22 · entrada escalonada dos cards
  initSplash();       // AGL-14 · 3 s → ao terminar, libera a interface
  initNewsletter();   // AGL-20 · abre aos 20 s de navegação
});
