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
    // TODO: validar que a URL contém /inventory.html
  })

  it('mostra erro com senha errada', () => {
    // TODO: logar com senha errada
    // TODO: validar a mensagem "Username and password do not match any user in this service"
  })

  it('mostra erro quando usuário fica vazio', () => {
    // TODO: só clicar em Login sem preencher nada
    // TODO: validar a mensagem "Username is required"
  })

  it('mostra erro quando senha fica vazia', () => {
    // TODO
  })

  it('fecha a mensagem de erro clicando no X', () => {
    // TODO: provocar um erro, clicar no botão X (dica: data-test="error-button")
    // TODO: validar que a mensagem NÃO existe mais (should('not.exist'))
  })

  it('faz logout', () => {
    // TODO: logar, abrir o menu (id="react-burger-menu-btn"), clicar em Logout
    // TODO: validar que voltou pra tela de login
  })

  // ⭐ DESAFIO: não deixa entrar direto na página de produtos sem logar
  it('bloqueia acesso direto a /inventory.html sem login', () => {
    // TODO: cy.visit('/inventory.html', { failOnStatusCode: false })
    // TODO: validar a mensagem de erro que aparece
  })
})
