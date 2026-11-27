const loginPage = require('../pages/LoginPage')
const homePage = require('../pages/HomePage')

describe('Login Tests', () => {

  beforeEach(() => {
    cy.visit('/')
    
    cy.fixture('dataTest').as('data')
    cy.fixture('constants').as('messages')
  });
  
  
  it('Verifying login page has been loaded properly', () => {
    loginPage.verifyTitleIsVisible()
    loginPage.verifyUsernameInputIsVisible()
    loginPage.verifyPasswordInputIsVisible()
    loginPage.verifyLoginButtonIsVisible()
  });

  it('Succesfully login', function() {
    loginPage.typeUsername(this.data.standard.username)
    loginPage.typePassword(this.data.standard.password)
    loginPage.clickLoginButton()
    homePage.verifyAnyItemIsVisible()
  });

  it('Unsuccesfully login', function() {
    loginPage.typeUsername(this.data.standard.username)
    loginPage.typePassword(this.data.standard.wrongPassword)
    loginPage.clickLoginButton()
    loginPage.verifyErrorMessageIsVisible(this.messages.errorMessages.invalidCredentials)
  });

})