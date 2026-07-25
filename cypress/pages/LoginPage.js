class LoginPage{

    elements = {
        title: () => cy.get('.login_logo'),
        usernameInput: () => cy.get('#user-name'),
        passwordInput: () => cy.get('#password'),
        loginButton: () => cy.get('#login-button')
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

}

module.exports = new LoginPage()