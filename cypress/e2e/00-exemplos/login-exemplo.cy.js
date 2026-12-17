// =====================================================================
// ✅ EXEMPLO RESOLVIDO — LEIA ESSE ANTES DE FAZER OS EXERCÍCIOS
// Rode com: npm run cy:open  → E2E Testing → escolha esse arquivo
// =====================================================================

import loginPage from '../../pages/LoginPage'

// describe = agrupa testes de uma funcionalidade (igual Jest)
describe('Login — exemplo resolvido', () => {
  // beforeEach = roda antes de CADA teste ("it")
  beforeEach(() => {
    cy.visit('/') // '/' usa o baseUrl do cypress.config.js
  })

  // ------------------------------------------------------------------
  // 1) O jeito "cru": get → ação → should
  // ------------------------------------------------------------------
  it('faz login com usuário válido (jeito cru)', () => {
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    // Asserções: o Cypress tenta de novo até passar ou dar timeout.
    // Não precisa de await, nem de sleep, nem de cy.wait(3000).
    cy.url().should('include', '/inventory.html')
    cy.get('[data-test="title"]').should('have.text', 'Products')
    cy.get('[data-test="inventory-item"]').should('have.length', 6)
  })

  // ------------------------------------------------------------------
  // 2) Usando fixture (dados de teste num JSON separado)
  // ------------------------------------------------------------------
  it('mostra erro pro usuário bloqueado (usando fixture)', () => {
    cy.fixture('usuarios').then((usuarios) => {
      cy.get('[data-test="username"]').type(usuarios.bloqueado.username)
      cy.get('[data-test="password"]').type(usuarios.bloqueado.password)
      cy.get('[data-test="login-button"]').click()
    })

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Sorry, this user has been locked out')
  })

  // ------------------------------------------------------------------
  // 3) Usando comando customizado (cypress/support/commands.js)
  // ------------------------------------------------------------------
  it('faz login usando cy.getByTest', () => {
    cy.getByTest('username').type('standard_user')
    cy.getByTest('password').type('secret_sauce')
    cy.getByTest('login-button').click()

    cy.url().should('include', '/inventory.html')
  })

  // ------------------------------------------------------------------
  // 4) Usando Page Object (cypress/pages/LoginPage.js)
  // ------------------------------------------------------------------
  it('faz login usando Page Object', () => {
    loginPage.login('standard_user', 'secret_sauce')
    cy.url().should('include', '/inventory.html')
  })
})
