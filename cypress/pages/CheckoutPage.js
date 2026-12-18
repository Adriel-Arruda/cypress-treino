// =====================================================================
// PAGE OBJECT — telas do checkout
// step-one (formulário) → step-two (resumo) → complete (confirmação)
// =====================================================================

class CheckoutPage {
  elementos = {
    nome: () => cy.get('[data-test="firstName"]'),
    sobrenome: () => cy.get('[data-test="lastName"]'),
    cep: () => cy.get('[data-test="postalCode"]'),
    botaoContinuar: () => cy.get('[data-test="continue"]'),
    botaoFinalizar: () => cy.get('[data-test="finish"]'),
    tituloConfirmacao: () => cy.get('[data-test="complete-header"]'),
  }

  // Recebe o objeto da fixture 'cliente': { firstName, lastName, postalCode }
  preencherDados(cliente) {
    this.elementos.nome().type(cliente.firstName)
    this.elementos.sobrenome().type(cliente.lastName)
    this.elementos.cep().type(cliente.postalCode)
    this.elementos.botaoContinuar().click()
  }

  finalizar() {
    this.elementos.botaoFinalizar().click()
  }

  validarCompraConcluida() {
    cy.url().should('include', '/checkout-complete.html')
    this.elementos.tituloConfirmacao().should('have.text', 'Thank you for your order!')
  }
}

export default new CheckoutPage()
