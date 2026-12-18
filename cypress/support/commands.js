// =====================================================================
// COMANDOS CUSTOMIZADOS
// Aqui você cria seus próprios "cy.algumaCoisa()" pra não repetir código.
// =====================================================================

// ✅ EXEMPLO PRONTO — pegar elemento pelo atributo data-test
// Uso: cy.getByTest('login-button').click()
Cypress.Commands.add('getByTest', (valor) => {
  return cy.get(`[data-test="${valor}"]`)
})

Cypress.Commands.add('login', (user, password) =>{
  cy.visit('/')
  cy.get('[data-test="username"]').type(user)
  cy.get('[data-test="password"]').type(password, {log:false})
  cy.get('[data-test="login-button"]').click()
})

// ⭐ DESAFIO (Dia 3) — versão com cy.session, que guarda a sessão
// e não refaz o login em todo teste (deixa a suíte MUITO mais rápida).
// Pesquise na doc: https://docs.cypress.io/api/commands/session
//
// Cypress.Commands.add('loginComSessao', (usuario, senha) => {
//   cy.session([usuario, senha], () => {
//     // TODO: mesmos passos do login
//     // TODO: garanta que chegou na página de produtos
//   })
// })

