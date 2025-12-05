class CheckoutPage {
  get billingFirstName() { return '#billing_first_name'; }
  get billingLastName() { return '#billing_last_name'; }
  get billingEmail() { return '#billing_email'; }
  get billingAddress() { return '#billing_address_1'; }
  get billingCity() { return '#billing_city'; }
  get billingPostcode() { return '#billing_postcode'; }
  get billingPhone() { return '#billing_phone'; }
  get paymentMethodInputs() { return '#payment input[type="radio"], .payment_methods input[type="radio"]'; }
  get termsCheckbox() { return '#terms, input#terms'; } // tenta id 'terms'
  get placeOrderButton() { return '#place_order, button#place_order'; }

  preencherDados(cliente) {
    cy.get(this.billingFirstName, { timeout: 10000 }).clear().type(cliente.nome)
    cy.get(this.billingLastName).clear().type(cliente.sobrenome)
    cy.get(this.billingEmail).clear().type(cliente.email)
    cy.get(this.billingAddress).clear().type(cliente.endereco)
    cy.get(this.billingCity).clear().type(cliente.cidade)
    cy.get(this.billingPostcode).clear().type(cliente.cep)
    cy.get(this.billingPhone).clear().type(cliente.telefone)
  }

  selecionarPrimeiroMetodoPagamento() {
    cy.get('body').then($body => {
      if ($body.find(this.paymentMethodInputs).length) {
        cy.get(this.paymentMethodInputs).first().check({ force: true })
      }
    })
  }

  aceitarTermos() {
    cy.get('body').then($body => {
      if ($body.find(this.termsCheckbox).length) {
        cy.get(this.termsCheckbox).first().check({ force: true })
      } else {
        // fallback: clicar no label se existir
        cy.contains('Li e concordo', { matchCase: false }).then(($el) => {
          if ($el && $el.length) cy.wrap($el).click({ force: true })
        }).catch(() => {})
      }
    })
  }

  finalizarPedido() {
    cy.get(this.placeOrderButton, { timeout: 10000 }).click({ force: true })
  }
}

export default new CheckoutPage();
