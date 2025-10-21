// Essential custom assertions for testing

/**
 * Check localStorage has user data
 */
Cypress.Commands.add('shouldHaveInLocalStorage', (key, expectedValue) => {
  cy.window().then((win) => {
    const actualValue = win.localStorage.getItem(key)
    if (expectedValue) {
      expect(actualValue).to.equal(JSON.stringify(expectedValue))
    } else {
      expect(actualValue).to.not.be.null
    }
  })
})

/**
 * Check element is visible
 */
Cypress.Commands.add('shouldBeVisible', (selector) => {
  cy.get(selector).should('be.visible')
})