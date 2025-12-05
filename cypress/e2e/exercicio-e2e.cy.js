/// <reference types="cypress" />
import { faker } from '@faker-js/faker'

context('Exercicio - Testes End-to-end - Fluxo de pedido', () => {
  beforeEach(() => {
    cy.visit('/')
  });

  it('Deve fazer um pedido na loja Ebac Shop de ponta a ponta', () => {
    // usa fixture com lista de produtos
    cy.fixture('produto').then((produtos) => {
      // adiciona cada produto por slug
      produtos.forEach((p) => {
        cy.log(`Adicionando produto ${p.nomeProduto}`)
        cy.adicionarProdutoPorSlug(p.slug, p.quantidade, p.tamanho, p.cor)
      })

      // ir para o carrinho (usa fallback se o botão não estiver visível)
      cy.irAoCarrinhoComFallback()

      // validação básica dos nomes no carrinho (se visível)
      produtos.forEach((p) => {
        cy.contains(p.nomeProduto, { timeout: 8000 }).should('exist')
      })

      // gerar cliente com faker (boa prática)
      const cliente = {
        nome: faker.person.firstName(),
        sobrenome: faker.person.lastName(),
        email: faker.internet.email(),
        endereco: faker.location.streetAddress(),
        cidade: faker.location.city(),
        cep: '01001-000', // usar um CEP válido se preferir
        telefone: faker.phone.number('9#########')
      }

      // finalizar compra
      cy.finalizarCompraComCliente(cliente)

      // validação final: aceita PT/EN
      cy.contains(/Pedido recebido|Obrigado\. Seu pedido foi recebido|Order received|Thank you.*order/i, { timeout: 20000 })
        .should('exist')
    })
  });
})
