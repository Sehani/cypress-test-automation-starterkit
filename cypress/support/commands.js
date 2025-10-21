// Essential custom commands for authentication testing

/**
 * Login command
 */
Cypress.Commands.add('login', (email, password) => {
  const envUser = Cypress.env('testData')?.users?.validUser || {}
  const userEmail = email ?? envUser.email
  const userPassword = password ?? envUser.password
  if (!userEmail || !userPassword) {
    throw new Error('Missing credentials. Define testData.users.validUser.email and .password in cypress.env.json or pass them to cy.login(email, password).')
  }
  cy.visit('/login')
  cy.get('[data-cy="email-input"]').clear().type(userEmail)
  cy.get('[data-cy="password-input"]').clear().type(userPassword)
  cy.get('[data-cy="submit-button"]').click()
  cy.url().should('include', '/dashboard')
})

/**
 * Logout command
 */
Cypress.Commands.add('logout', () => {
  cy.get('[data-cy="logout-button"]').click()
  cy.url().should('include', '/login')
})

/**
 * Clear authentication data
 */
Cypress.Commands.add('clearAuth', () => {
  cy.clearCookies()
  cy.clearLocalStorage()
  cy.window().then((win) => {
    win.localStorage.clear()
    win.sessionStorage.clear()
  })
})