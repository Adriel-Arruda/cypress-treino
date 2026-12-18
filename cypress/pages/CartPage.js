// =====================================================================
// PAGE OBJECT — tela do carrinho (/cart.html)
// =====================================================================

class CartPage {
    elementos = {
        itens: () => cy.get('[data-test="inventory-item"]'),
        checkout: () => cy.get('[data-test="checkout"]'),
        continueComprando: () => cy.get('[data-test="continue-shopping"]'),
        precos: () => cy.get('[data-test="inventory-item-price"]'),
    }

    removeItem(nome){
        cy.get(`[data-test="remove-${nome}"]`).click()
    }

    irParaCheckout(){
        this.elementos.checkout().click()
    }

    continuarComprando(){
        this.elementos.continueComprando().click()
    }
}

export default new CartPage()
