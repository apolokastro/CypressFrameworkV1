const homePage = require('../pages/HomePage')
const loginPage = require('../pages/LoginPage')

describe('Home Page Tests', () => {

  beforeEach(() => {
    cy.visit('/')
    
    cy.fixture('dataTest').as('data')
    cy.fixture('items').as('item')
  });
  
  
  it('Verifying elements on the home page', function() {
    loginPage.typeUsername(this.data.standard.username)
    loginPage.typePassword(this.data.standard.password)
    loginPage.clickLoginButton()

    homePage.verifyTitleIsVisible()
    homePage.verifyShoppingCartIsVisible()
    homePage.verifySubtitleIsVisible()
    homePage.verifyFilterButtonIsVisible()
    homePage.verifyMenuButtonIsVisible()
    homePage.verifyAnyItemIsVisible()   
  });

  it('Verifying article item page', function() {
    loginPage.typeUsername(this.data.standard.username)
    loginPage.typePassword(this.data.standard.password)
    loginPage.clickLoginButton()

    homePage.verifyItemNameIsVisible(this.item.bikeLight.itemName)
    homePage.clickItemName(this.item.bikeLight.itemName)
  })

})