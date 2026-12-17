const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    // Site de treino: um e-commerce falso feito pra quem está aprendendo automação
    baseUrl: 'https://www.saucedemo.com',

    // Tamanho da janela do navegador durante os testes
    viewportWidth: 1280,
    viewportHeight: 800,

    // Quanto tempo o Cypress fica "tentando de novo" antes de falhar (padrão: 4000 ms)
    defaultCommandTimeout: 6000,

    // Grava vídeo só quando roda no modo headless (cypress run). Desligado pra ficar rápido.
    video: false,

    // Tira print automático quando um teste falha no "cypress run"
    screenshotOnRunFailure: true,

    // Se um teste falhar no CI, tenta de novo 1 vez (ajuda com testes instáveis).
    // No modo interativo (cypress open) não repete, pra você ver o erro de verdade.
    retries: {
      runMode: 1,
      openMode: 0,
    },

    // Variáveis que você pode ler nos testes com Cypress.env('apiUrl')
    env: {
      apiUrl: 'https://jsonplaceholder.typicode.com',
    },
  },
})
