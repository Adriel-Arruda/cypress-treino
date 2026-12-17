// =====================================================================
// ✏️ EXERCÍCIO (Dia 4) — complete esse Page Object da tela de produtos
// Use o LoginPage.js como modelo.
// Abra o site, aperte F12 e inspecione os elementos pra achar os data-test.
// =====================================================================

class InventoryPage {
  elementos = {
    listaProdutos: () => cy.get('[data-test="inventory-list"]'),
    badgeCarrinho: () => cy.get('[data-test="shopping-cart-badge"]'),
    linkCarrinho: () => cy.get('[data-test="shopping-cart-link"]'),
    // TODO: seletor do <select> de ordenação (dica: product-sort-container)
    // TODO: seletor dos preços dos produtos (dica: inventory-item-price)
  }

  adicionarAoCarrinho(nomeDoProdutoNoDataTest) {
    // Ex.: 'sauce-labs-backpack' -> [data-test="add-to-cart-sauce-labs-backpack"]
    cy.get(`[data-test="add-to-cart-${nomeDoProdutoNoDataTest}"]`).click()
  }

  // TODO: removerDoCarrinho(nome)
  // TODO: ordenarPor(opcao)  -> 'az', 'za', 'lohi', 'hilo'
  // TODO: irParaCarrinho()
}

export default new InventoryPage()
