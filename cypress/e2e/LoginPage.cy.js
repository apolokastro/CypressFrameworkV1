const loginPage = require('../pages/LoginPage')

describe('Login Tests', () => {

  beforeEach(() => {
    cy.visit('/')
    
    cy.fixture('dataTest').as('data')
  });
  
  
  it('Verifying elements on the login page', () => {
    loginPage.verifyTitleIsVisible()
    loginPage.verifyUsernameInputIsVisible()
    loginPage.verifyPasswordInputIsVisible()
    loginPage.verifyLoginButtonIsVisible()
  });

  it('Succesfulliy login', function() {
    loginPage.typeUsername(this.data.standard.username)
    loginPage.typePassword(this.data.standard.password)
    loginPage.clickLoginButton()
  });

})