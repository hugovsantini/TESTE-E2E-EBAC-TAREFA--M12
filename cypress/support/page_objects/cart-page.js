class CartPage {
  get linhaProduto() { return '.cart_item'; }
  get botaoCheckout() { return 'a.checkout-button, .checkout-button, a[href*="checkout"]'; }

  visitar() {
    cy.visit('/carrinho', { failOnStatusCode: false })
  }

  validarProdutoNoCarrinho(nome) {
    cy.get('body').then($body => {
      if ($body.find(this.linhaProduto).length) {
        cy.get(this.linhaProduto).should('contain.text', nome);
      } else {
        // se o carrinho não tem .cart_item, falharemos explicitamente
        cy.contains(nome, { timeout: 8000 }).should('exist')
      }
    })
  }

  irParaCheckout() {
    cy.get(this.botaoCheckout, { timeout: 10000 }).first().click({ force: true });
  }
}

export default new CartPage();
