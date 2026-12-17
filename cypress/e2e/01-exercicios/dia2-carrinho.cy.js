// =====================================================================
// ✏️ DIA 2 — PRODUTOS E CARRINHO
// Objetivo: listas, .each, .invoke, .eq, ordenação e fixtures.
// =====================================================================

describe('Dia 2 — Produtos e carrinho', () => {
  beforeEach(() => {
    // TODO: logar usando a fixture 'usuarios' (usuário padrao)
    // Dica: cy.fixture('usuarios').then((u) => { ... })
  })

  it('mostra 6 produtos', () => {
    // TODO: validar que existem 6 [data-test="inventory-item"]
  })

  it('adiciona a mochila no carrinho e o contador vira 1', () => {
    // TODO: clicar em add-to-cart-sauce-labs-backpack
    // TODO: validar shopping-cart-badge com texto '1'
  })

  it('adiciona 3 produtos e o contador vira 3', () => {
    // TODO
  })

  it('remove um produto e o contador some', () => {
    // TODO: adicionar, depois clicar em remove-sauce-labs-backpack
    // TODO: validar que o badge não existe
  })

  it('o produto adicionado aparece na página do carrinho', () => {
    // TODO: adicionar, ir pro carrinho, validar o nome do produto lá
  })

  it('ordena por nome Z → A', () => {
    // TODO: cy.get('[data-test="product-sort-container"]').select('za')
    // TODO: validar que o primeiro produto é "Test.allTheThings() T-Shirt (Red)"
    // Dica: cy.get('[data-test="inventory-item-name"]').first()
  })

  // ⭐ DESAFIO: esse é o tipo de teste que impressiona em entrevista
  it('ordena por preço menor → maior de verdade', () => {
    // TODO: selecionar 'lohi'
    // TODO: pegar TODOS os preços, transformar em número e conferir se estão em ordem
    // Dica:
    // cy.get('[data-test="inventory-item-price"]').then(($precos) => {
    //   const valores = [...$precos].map((el) => Number(el.innerText.replace('$', '')))
    //   const ordenados = [...valores].sort((a, b) => a - b)
    //   expect(valores).to.deep.equal(ordenados)
    // })
  })
})
