// cypress/support/page_objects/nome-funcionalida.page.js
class NomeFuncionalidade {
  // exemplo de métodos reutilizáveis solicitados pelo exercício
  visitarHome() {
    cy.visit('/')
  }

  buscarEAbrirProduto(nomeProduto) {
    cy.get('input[name="s"], input.search-field', { timeout: 10000 }).should('be.visible').clear().type(`${nomeProduto}{enter}`, { force: true })
    cy.contains('.products .product', nomeProduto, { timeout: 10000 }).find('a').first().click()
  }

  voltarHome() {
    cy.visit('/')
  }
}

export default new NomeFuncionalidade()
