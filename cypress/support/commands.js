// =====================================================================
// COMANDOS CUSTOMIZADOS
// Aqui você cria seus próprios "cy.algumaCoisa()" pra não repetir código.
// =====================================================================

// ✅ EXEMPLO PRONTO — pegar elemento pelo atributo data-test
// Uso: cy.getByTest('login-button').click()
Cypress.Commands.add('getByTest', (valor) => {
  return cy.get(`[data-test="${valor}"]`)
})

// ✏️ EXERCÍCIO (Dia 3) — crie o comando cy.login(usuario, senha)
// Ele deve: visitar '/', digitar usuário, digitar senha e clicar em entrar.
// Dica: use o cy.getByTest de cima.
//
// Cypress.Commands.add('login', (usuario, senha) => {
//   // TODO
// })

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
