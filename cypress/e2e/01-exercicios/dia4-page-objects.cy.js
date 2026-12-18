// =====================================================================
// ✏️ DIA 4 — REFATORAR COM PAGE OBJECTS
// 1) Complete cypress/pages/InventoryPage.js
// 2) Crie cypress/pages/CartPage.js e cypress/pages/CheckoutPage.js
// 3) Reescreva aqui o fluxo de compra do Dia 3 usando só Page Objects
//    O teste deve ficar legível quase como português/inglês.
// =====================================================================

import loginPage from '../../pages/LoginPage'
import inventoryPage from '../../pages/InventoryPage'
import cartPage from '../../pages/CartPage'
import checkoutPage from '../../pages/CheckoutPage'

describe('Dia 4 — Compra com Page Objects', () => {
  beforeEach(() => {
    loginPage.login('standard_user', 'secret_sauce')
  })

  it('compra a mochila', () => {
    inventoryPage.adicionarAoCarrinho('sauce-labs-backpack')
    inventoryPage.irParaCarrinho()

    cartPage.elementos.itens().should('have.length', 1).and('contain.text', 'Sauce Labs Backpack')
    cartPage.irParaCheckout()

    cy.fixture('cliente').then((cliente) => {
      checkoutPage.preencherDados(cliente)
    })
    checkoutPage.finalizar()
    checkoutPage.validarCompraConcluida()
  })
})
