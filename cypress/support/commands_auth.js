// cypress/support/commands_auth.js
import { faker } from '@faker-js/faker'

/**
 * login(email, senha)
 * Faz login via UI - espera pelo título da página "Minha conta".
 */
Cypress.Commands.add('login', (email, senha) => {
  cy.visit('/minha-conta')

  // garante que os campos estejam visíveis antes de digitar
  cy.get('#username, #username', { timeout: 10000 }).should('be.visible').clear().type(email)
  cy.get('#password', { timeout: 10000 }).should('be.visible').clear().type(senha, { log: false })
  cy.get('.woocommerce-form > .button, button[name="login"], button[type="submit"]').first().click()

  // validação leve para garantir que o login aconteceu
  cy.get('.page-title', { timeout: 10000 }).should('contain', 'Minha conta')
})

/**
 * registerRandomUser()
 * Registra um usuário aleatório via UI e devolve { email, senha } como Cypress chainable.
 * Uso: cy.registerRandomUser().then(creds => { cy.login(creds.email, creds.password) })
 */
Cypress.Commands.add('registerRandomUser', () => {
  const email = `user.${Date.now()}@teste.local`
  const password = faker.internet.password(10) // senha segura aleatória

  cy.visit('/minha-conta')

  // garante visibilidade dos campos de registro e preenche
  cy.get('#reg_email', { timeout: 10000 }).should('be.visible').clear().type(email)
  cy.get('#reg_password').should('be.visible').clear().type(password, { log: false })

  // botão de registro (fallback em seletores)
  cy.get(':nth-child(4) > .button, button[name="register"], button[type="submit"]').first().click()

  // retorna as credenciais ao fluxo do Cypress
  return cy.wrap({ email, password })
})
