class LoginPage{

    elements = {
        title: () => cy.get('.login_logo'),
        usernameInput: () => cy.get('#user-name'),
        passwordInput: () => cy.get('#password'),
        loginButton: () => cy.get('#login-button'),
        errorMessage: () => cy.get('h3[data-test="error"]')
    }

    //title
    verifyTitleIsVisible(){
        this.elements.title().should('be.visible')
    }

    //username input
    verifyUsernameInputIsVisible(){
        this.elements.usernameInput().should('be.visible')
    }

    typeUsername(username){
        this.elements.usernameInput().type(username)
    }

    //password input
    verifyPasswordInputIsVisible(){
        this.elements.passwordInput().should('be.visible')
    }   

    typePassword(password){
        this.elements.passwordInput().type(password)
    }

    //login button
    verifyLoginButtonIsVisible(){
        this.elements.loginButton().should('be.visible')
    }   

    clickLoginButton(){
        this.elements.loginButton().click()
    }

    //error messages
    verifyErrorMessageIsVisible(message){
        this.elements.errorMessage().should('be.visible')
        this.elements.errorMessage().should('have.text', message)
    }   

}

module.exports = new LoginPage()