// =====================================================================
// ✏️ DIA 3 — CHECKOUT (fluxo ponta a ponta) + COMANDO cy.login
// Antes: crie o comando cy.login em cypress/support/commands.js
// =====================================================================

describe('Dia 3 — Checkout', () => {
  beforeEach(() => {
    // TODO: cy.login('standard_user', 'secret_sauce')
    cy.fixture('usuarios').then((u) => {
      cy.login(u.padrao.username, u.padrao.password)
    })
  })

  it('compra um produto do começo ao fim', () => {
    // 1) Tela de produtos: adiciona a mochila
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')

    // 2) Carrinho: confere o produto e vai pro checkout
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.get('[data-test="inventory-item-name"]').should('have.text', 'Sauce Labs Backpack')
    cy.get('[data-test="checkout"]').click()

    // 3) Dados do cliente: lidos da fixture cypress/fixtures/cliente.json
    cy.fixture('cliente').then((cliente) => {
      cy.get('[data-test="firstName"]').type(cliente.firstName)
      cy.get('[data-test="lastName"]').type(cliente.lastName)
      cy.get('[data-test="postalCode"]').type(cliente.postalCode)
    })
    cy.get('[data-test="continue"]').click()

    // 4) Resumo: confere que o produto está lá e finaliza
    cy.url().should('include', '/checkout-step-two.html')
    cy.get('[data-test="inventory-item-name"]').should('have.text', 'Sauce Labs Backpack')
    cy.get('[data-test="finish"]').click()

    // 5) Confirmação
    cy.url().should('include', '/checkout-complete.html')
    cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!')
  })

  it('não deixa continuar sem o primeiro nome', () => {
    // 1) Tela de produtos: adiciona a mochila
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')

    // 2) Carrinho: confere o produto e vai pro checkout
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.get('[data-test="inventory-item-name"]').should('have.text', 'Sauce Labs Backpack')
    cy.get('[data-test="checkout"]').click()

    // 3) Dados do cliente: lidos da fixture cypress/fixtures/cliente.json
    cy.fixture('cliente').then((cliente) => {
      cy.get('[data-test="lastName"]').type(cliente.lastName)
      cy.get('[data-test="postalCode"]').type(cliente.postalCode)
    })
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="error"]').should('contain', 'Error: First Name is required')
  
  })


  it('não deixa continuar sem o CEP', () => {
    // 1) Tela de produtos: adiciona a mochila
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')

    // 2) Carrinho: confere o produto e vai pro checkout
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.get('[data-test="inventory-item-name"]').should('have.text', 'Sauce Labs Backpack')
    cy.get('[data-test="checkout"]').click()

    // 3) Dados do cliente: lidos da fixture cypress/fixtures/cliente.json
    cy.fixture('cliente').then((cliente) => {
      cy.get('[data-test="firstName"]').type(cliente.firstName)
      cy.get('[data-test="lastName"]').type(cliente.lastName)
    })
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="error"]').should('contain', 'Error: Postal Code is required')  })

  // ⭐ DESAFIO
  it('o total do resumo bate com a soma dos itens + taxa', () => {
    // 1) Tela de produtos: adiciona a mochila
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '2')

    // 2) Carrinho: confere que tem 2 itens e vai pro checkout
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.get('[data-test="inventory-item"]').should('have.length', 2)
    cy.get('[data-test="checkout"]').click()

    // 3) Dados do cliente: lidos da fixture cypress/fixtures/cliente.json
    cy.fixture('cliente').then((cliente) => {
      cy.get('[data-test="firstName"]').type(cliente.firstName)
      cy.get('[data-test="lastName"]').type(cliente.lastName)
      cy.get('[data-test="postalCode"]').type(cliente.postalCode)
    })
    cy.get('[data-test="continue"]').click()
    
    //4 valida se valores estão corretos
    const paraNumero = (texto) => Number(texto.split('$')[1])   // "Tax: $3.20" → 3.2

    cy.get('[data-test="subtotal-label"]').invoke('text').then((subtotalTexto) => {
      cy.get('[data-test="tax-label"]').invoke('text').then((taxaTexto) => {
        cy.get('[data-test="total-label"]').invoke('text').then((totalTexto) => {
          const subtotal = paraNumero(subtotalTexto)
          const taxa = paraNumero(taxaTexto)
          const total = paraNumero(totalTexto)

          expect(subtotal + taxa).to.be.closeTo(total, 0.01)
        })
      })
    })
  })
})
