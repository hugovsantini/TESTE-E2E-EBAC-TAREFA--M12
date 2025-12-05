// cypress/support/commands.js

import productsPage from './page_objects/products-page'
import cartPage from './page_objects/cart-page'
import checkoutPage from './page_objects/checkout-page'

/**
 * Comando de login reutilizável (usado pelo teste de login)
 */
Cypress.Commands.add('login', (usuario, senha) => {
  cy.visit('/minha-conta')
  cy.get('#username', { timeout: 10000 }).should('be.visible').clear().type(usuario)
  cy.get('#password').should('be.visible').clear().type(senha, { log: false })
  cy.get('.woocommerce-form > .button').click()
  // validação leve: aguarda painel da conta
  cy.get('.page-title', { timeout: 10000 }).should('contain', 'Minha conta')
})

/**
 * Adiciona produto por slug — robusto para variações e espera por mensagem de sucesso.
 * Não usa cy.wait(...).catch(...) (inválido). Em vez disso, valida via DOM.
 */
Cypress.Commands.add('adicionarProdutoPorSlug', (slug, quantidade = 1, tamanho = null, cor = null) => {
  // abre a página do produto (productsPage.abrirPorSlug deve chamar cy.visit('/produtos/' + slug + '/'))
  productsPage.abrirPorSlug(slug)

  // espera o body carregar para garantir JS e variações carregadas
  cy.get('body', { timeout: 10000 }).should('exist')

  // pequenas esperas para o JS de variação (não abuse)
  cy.wait(500)

  // seleciona variações de forma segura (o método interno já usa force quando necessário)
  productsPage.selecionarVariacaoPorTexto(tamanho, cor)

  // define quantidade se informada
  productsPage.definirQuantidade(quantidade)

  // clica em adicionar ao carrinho
  productsPage.clicarAdicionarAoCarrinho()

  // validação robusta: se mensagem de sucesso existir -> ok, se erro (combinação indisponível) loga e lança
  cy.get('body').then(($body) => {
    // caso sucesso
    if ($body.find(productsPage.mensagemSucessoCarrinho).length) {
      cy.get(productsPage.mensagemSucessoCarrinho, { timeout: 15000 }).should('be.visible')
      return
    }
    // caso exista mensagem de erro padrão do WooCommerce (variação indisponível)
    if ($body.find('.woocommerce-error').length) {
      cy.get('.woocommerce-error').then($err => {
        const msg = $err.text().trim()
        // registra e lança para evidenciar o problema com a combinação
        cy.log('Erro ao adicionar: ' + msg)
        throw new Error('Produto não adicionado: ' + msg)
      })
    } else {
      // nenhum dos elementos esperados apareceu — timeout/ problema inesperado
      // tenta buscar mensagem por texto como fallback
      cy.contains('adicionado', { timeout: 15000 }).then(() => {
        // encontrado por texto (ok)
      }).catch(() => {
        throw new Error('Não foi possível confirmar adição ao carrinho para slug: ' + slug)
      })
    }
  })
})

/**
 * Navegar para o carrinho com fallback:
 *  - tenta clicar no ícone/link visível (usa force se oculto)
 *  - se não encontrar, visita rota /carrinho (failOnStatusCode: false para não quebrar se rota diferente)
 */
Cypress.Commands.add('irAoCarrinhoComFallback', () => {
  const selector = 'a.cart-contents, a[href*="carrinho"], a[href*="cart"], .site-header-cart a'
  cy.get('body').then($body => {
    if ($body.find(selector).length) {
      // tenta clicar e força se estiver oculto em mobile
      cy.get(selector).first().click({ force: true })
    } else {
      // fallback: visitar rota conhecida (não falha no status)
      cy.visit('/carrinho', { failOnStatusCode: false })
    }
  })
})

/**
 * Finalizar compra com objeto cliente.
 * Garante que estamos no checkout; sanitiza telefone antes de digitar (só dígitos).
 */
Cypress.Commands.add('finalizarCompraComCliente', (cliente) => {
  // ir ao checkout se estivermos no carrinho
  cy.get('body').then($body => {
    if ($body.find('a.checkout-button, .checkout-button, a[href*="checkout"]').length) {
      cy.get('a.checkout-button, .checkout-button, a[href*="checkout"]').first().click({ force: true })
    } else {
      // nada — assume que já está no checkout
    }
  })

  // pequena espera para o script do checkout
  cy.wait(800)

  // sanitizar telefone (somente dígitos)
  if (cliente.telefone) {
    cliente.telefone = String(cliente.telefone).replace(/\D/g, '')
  }

  // preencher dados e finalizar (métodos no page object do checkout)
  checkoutPage.preencherDados(cliente)
  checkoutPage.selecionarPrimeiroMetodoPagamento()
  checkoutPage.aceitarTermos()
  checkoutPage.finalizarPedido()
})
