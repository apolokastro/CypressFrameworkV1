const loginPage = require('../pages/LoginPage')

describe('Login Tests', () => {
  it('Verifying elements on the login page', () => {
    cy.visit('/')
    
    loginPage.elements.title().should('be.visible')
    loginPage.elements.usernameInput().should('be.visible')
    loginPage.elements.passwordInput().should('be.visible')
    loginPage.elements.loginButton().should('be.visible')
  })

})