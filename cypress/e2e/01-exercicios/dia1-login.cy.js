// =====================================================================
// ✏️ DIA 1 — LOGIN
// Objetivo: dominar get → ação → should.
// Use SÓ cy.get, .type, .click, .should. Nada de Page Object ainda.
// Dica: abra https://www.saucedemo.com, aperte F12 e inspecione os elementos.
// =====================================================================

describe('Dia 1 — Login', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('faz login com sucesso usando standard_user', () => {
    // TODO: digitar usuário e senha, clicar em Login
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    // TODO: validar que a URL contém /inventory.html
    cy.url().should('include', '/inventory.html')
  })

  it('mostra erro com senha errada', () => {
    // TODO: logar com senha errada
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('wrong_password')
    cy.get('[data-test="login-button"]').click()

    // TODO: validar a mensagem "Username and password do not match any user in this service"
    cy.get('[data-test="error"]').should('be.visible').and('contain', 'Username and password do not match')
  })

  it('mostra erro quando usuário fica vazio', () => {
    // TODO: só clicar em Login sem preencher nada
    cy.get('[data-test="login-button"]').click()
    // TODO: validar a mensagem "Username is required"
    cy.get('[data-test="error"]').should('be.visible').and('contain', 'Username is required')
  })

  it('mostra erro quando senha fica vazia', () => {
    // TODO
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="login-button"]').click()

    cy.get('[data-test="error"]').should('be.visible').and('contain', 'Password is required')
  })

  it('fecha a mensagem de erro clicando no X', () => {
    // TODO: provocar um erro, clicar no botão X (dica: data-test="error-button")
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').should('be.visible').and('contain', 'Password is required')
    cy.get('[data-test="error-button"]').click()
    
    // TODO: validar que a mensagem NÃO existe mais (should('not.exist'))
    cy.get('[data-test="error"]').should('not.exist')
  })

  it('faz logout', () => {
    // TODO: logar, abrir o menu (id="react-burger-menu-btn"), clicar em Logout
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.url().should('contain', '/inventory.html')
    cy.get('[id="react-burger-menu-btn"]').click()
    cy.get('[data-test="logout-sidebar-link"]').click()
    
    // TODO: validar que voltou pra tela de login
    cy.get('[data-test="login-button"]').should('be.visible')
  })

  // ⭐ DESAFIO: não deixa entrar direto na página de produtos sem logar
  it('bloqueia acesso direto a /inventory.html sem login', () => {
    // TODO: cy.visit('/inventory.html', { failOnStatusCode: false })
    cy.visit('/inventory.html', { failOnStatusCode: false })
    // TODO: validar a mensagem de erro que aparece
    cy.get('[data-test="error"]').should('be.visible').and('contain', "You can only access '/inventory.html' when you are logged in.")
  })
})
