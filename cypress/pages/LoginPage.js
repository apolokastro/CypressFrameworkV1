class LoginPage{

    elements = {
        title: () => cy.get('.login_logo'),
        usernameInput: () => cy.get('#user-name'),
        passwordInput: () => cy.get('#password'),
        loginButton: () => cy.get('#login-button')
    }

    typeUsername(username){
        this.elements.usernameInput().type(username)
    }

}

module.exports = new LoginPage()