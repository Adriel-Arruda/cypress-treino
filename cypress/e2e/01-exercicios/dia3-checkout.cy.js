// =====================================================================
// ✏️ DIA 3 — CHECKOUT (fluxo ponta a ponta) + COMANDO cy.login
// Antes: crie o comando cy.login em cypress/support/commands.js
// =====================================================================

describe('Dia 3 — Checkout', () => {
  beforeEach(() => {
    // TODO: cy.login('standard_user', 'secret_sauce')
    // ⭐ depois troque por cy.loginComSessao(...) e veja a diferença de tempo
  })

  it('compra um produto do começo ao fim', () => {
    // TODO: adicionar produto
    // TODO: ir pro carrinho → checkout
    // TODO: preencher firstName, lastName, postalCode com a fixture 'cliente'
    // TODO: continue → finish
    // TODO: validar "Thank you for your order!" (data-test="complete-header")
  })

  it('não deixa continuar sem o primeiro nome', () => {
    // TODO: validar "Error: First Name is required"
  })

  it('não deixa continuar sem o CEP', () => {
    // TODO: validar "Error: Postal Code is required"
  })

  // ⭐ DESAFIO
  it('o total do resumo bate com a soma dos itens + taxa', () => {
    // TODO: adicionar 2 produtos, ir até o overview (checkout-step-two)
    // TODO: ler subtotal (data-test="subtotal-label"), tax (tax-label) e total (total-label)
    // TODO: validar que subtotal + tax === total
  })
})
