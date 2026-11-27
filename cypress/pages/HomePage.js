class HomePage {

    elements = {
        title: () => cy.get('.app_logo'),
        shoppingCart: () => cy.get('.shopping_cart_link'),
        subtitle: () => cy.get('.title'),

        //sort & filter
        sortSelectOptions: () => cy.get('.product_sort_container'),

        //menu
        menuButton: () => cy.get('#react-burger-menu-btn'),

        //items
        anyItem: () => cy.get('[data-test="inventory-item"]')
    }

    //title
    verifyTitleIsVisible(){
        this.elements.title().should('be.visible')
    }

    //shopping cart button
    verifyShoppingCartIsVisible(){
        this.elements.shoppingCart().should('be.visible')
    }

    //subtitle
    verifySubtitleIsVisible(){
        this.elements.subtitle().should('be.visible')
    }

    //sort & filter
    verifyFilterButtonIsVisible(){
        this.elements.sortSelectOptions().should('be.visible')
    }

    //menu button
    verifyMenuButtonIsVisible(){
        this.elements.menuButton().should('be.visible')
    }

    //items section
    verifyAnyItemIsVisible(){
        this.elements.anyItem().should('be.visible')
    }

    //article item
    verifyItemNameIsVisible(item){
        this.elements.anyItem().contains(item).should('be.visible')
    }

    clickItemName(item){
        this.elements.anyItem().contains(item).click()
    }

}

module.exports = new HomePage()