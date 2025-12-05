class ProductsPage {
  // seletores (ajuste se necessário)
  get listaProdutos() { return '.product-block, .products .product'; }
  get campoQuantidade() { return 'input.qty, .qty'; }
  get botaoAdicionar() { return 'button.single_add_to_cart_button, button.add_to_cart_button'; }
  get mensagemSucessoCarrinho() { return '.woocommerce-message'; }

  abrirPorSlug(slug) {
    // tenta rota /produtos/slug/ (padrão do repositório)
    return cy.visit(`/produtos/${slug}/`, { failOnStatusCode: false })
  }

  selecionarVariacaoPorTexto(tamanho, cor) {
    // tenta selecionar por texto nas opções; matchCase false para ser mais flexível
    if (tamanho) {
      cy.get('body').then($body => {
        if ($body.find('.variations_form').length > 0) {
          // clicar no botão que contenha o texto do tamanho
          cy.contains('.variations_form .button-variable-item, .variations_form .value .button', tamanho, { matchCase: false })
            .first()
            .click({ force: true });
        }
      });
    }

    if (cor) {
      cy.get('body').then($body => {
        if ($body.find('.variations_form').length > 0) {
          cy.contains('.variations_form .button-variable-item, .variations_form .value .button', cor, { matchCase: false })
            .first()
            .click({ force: true });
        }
      });
    }
  }

  definirQuantidade(qtd) {
    if (qtd) {
      cy.get(this.campoQuantidade).clear().type(String(qtd), { force: true });
    }
  }

  clicarAdicionarAoCarrinho() {
    cy.get(this.botaoAdicionar, { timeout: 10000 }).should('be.visible').click({ force: true });
  }

  validarMensagemSucesso(timeout = 15000) {
    // validar a mensagem de sucesso do WooCommerce
    cy.get('body').then($body => {
      if ($body.find(this.mensagemSucessoCarrinho).length) {
        cy.get(this.mensagemSucessoCarrinho, { timeout }).should('be.visible');
      } else {
        // fallback: esperar um pequeno tempo para o fragment refresh do WooCommerce
        cy.wait(800);
        cy.get(this.mensagemSucessoCarrinho, { timeout }).should('be.visible');
      }
    });
  }
}

export default new ProductsPage();
