const loginPage = require('../pages/LoginPage')

describe('Login Tests', () => {

  beforeEach(() => {
    cy.visit('/')
    
    cy.fixture('dataTest').as('data')
    cy.fixture('constants').as('messages')
  });
  
  
  it('Verifying elements on the login page', () => {
    loginPage.verifyTitleIsVisible()
    loginPage.verifyUsernameInputIsVisible()
    loginPage.verifyPasswordInputIsVisible()
    loginPage.verifyLoginButtonIsVisible()
  });

  it('Succesfully login', function() {
    loginPage.typeUsername(this.data.standard.username)
    loginPage.typePassword(this.data.standard.password)
    loginPage.clickLoginButton()
  });

  it('Unsuccesfully login', function() {
    loginPage.typeUsername(this.data.standard.username)
    loginPage.typePassword(this.data.standard.wrongPassword)
    loginPage.clickLoginButton()
    loginPage.verifyErrorMessageIsVisible(this.messages.errorMessages.invalidCredentials)
  });

})