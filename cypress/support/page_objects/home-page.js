// cypress/support/page_objects/home-page.js
class HomePage {
  campoBusca = 'input[name="s"], input.search-field'
  botaoBuscar = 'button[type="submit"], button.search-submit'
  listaProdutos = '.products .product'
  primeiroProduto = '.products .product a'

  visitar() {
    cy.visit('/')
  }

  buscarProduto(termo) {
    cy.get(this.campoBusca).clear().type(termo + '{enter}', { force: true })
  }

  abrirPrimeiroProduto() {
    cy.get(this.primeiroProduto).first().click()
  }
}

export default new HomePage()
