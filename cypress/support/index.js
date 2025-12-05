// cypress/support/index.js
// importa comandos customizados (obrigatório para usar cy.login, etc)
import './commands'

// (opcional) ignorar exceções não tratadas da aplicação.
// Cypress.on('uncaught:exception', (err, runnable) => {
//   return false
// })

// cypress/support/index.js

// já existente: importa comandos gerais (produtos, checkout...) - NÃO REMOVA
import './commands'

// novo: comandos só para autenticação (separados para não misturar responsabilidades)
import './commands_auth'
