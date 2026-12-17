// =====================================================================
// ✏️ DIA 2 — PRODUTOS E CARRINHO
// Objetivo: listas, .each, .invoke, .eq, ordenação e fixtures.
// =====================================================================

describe('Dia 2 — Produtos e carrinho', () => {
  beforeEach(() => {
    cy.visit('/')
    // TODO: logar usando a fixture 'usuarios' (usuário padrao)
    // Dica: cy.fixture('usuarios').then((u) => { ... })
    cy.fixture('usuarios').then((u) => { 
      cy.get('[data-test="username"]').type(u.padrao.username)
      cy.get('[data-test="password"]').type(u.padrao.password, {log:false})
      cy.get('[data-test="login-button"]').click()
     })
  })

  it('mostra 6 produtos', () => {
    // TODO: validar que existem 6 [data-test="inventory-item"]
    cy.get('[data-test="inventory-item"]').should('have.length', 6)
  })

  it('adiciona a mochila no carrinho e o contador vira 1', () => {
    // TODO: clicar em add-to-cart-sauce-labs-backpack
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    // TODO: validar shopping-cart-badge com texto '1'
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')
  })

  it('adiciona 3 produtos e o contador vira 3', () => {
    // TODO
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click()

    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '3')

  })

  it('remove um produto e o contador some', () => {
    // TODO: adicionar, depois clicar em remove-sauce-labs-backpack
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click()

    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '3')
    cy.get('[data-test="remove-sauce-labs-backpack"]').click()
    // TODO: validar que o badge não existe
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '2')

  })

  it('o produto adicionado aparece na página do carrinho', () => {
    // TODO: adicionar, ir pro carrinho, validar o nome do produto lá
    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')
    
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.get('[data-test="inventory-item"]').should('have.length', 1).and('contain.text', 'Sauce Labs Bolt T-Shirt')


  })

  it('ordena por nome Z → A', () => {
    // TODO: cy.get('[data-test="product-sort-container"]').select('za')
    cy.get('[data-test="product-sort-container"]').select('za')
    // TODO: validar que o primeiro produto é "Test.allTheThings() T-Shirt (Red)"
    cy.get('[data-test="inventory-item-name"]').first().should('have.text', 'Test.allTheThings() T-Shirt (Red)')
    // Dica: cy.get('[data-test="inventory-item-name"]').first()
  })

  // ⭐ DESAFIO: esse é o tipo de teste que impressiona em entrevista
  it('ordena por preço menor → maior de verdade', () => {
    // TODO: selecionar 'lohi'
    cy.get('[data-test="product-sort-container"]').select('lohi')
    // TODO: pegar TODOS os preços, transformar em número e conferir se estão em ordem
    cy.get('[data-test="inventory-item-price"]').then(($precos)=>{
      const valores = [...$precos].map(preco => Number(preco.innerText.replace('$', '')))
      const ordenados = [...valores].sort((a, b) => a - b)
      expect(valores).to.deep.equal(ordenados)
    })

  })
})
