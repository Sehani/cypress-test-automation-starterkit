describe('Logout Flow', () => {
  beforeEach(() => {
    cy.clearAuth()
    cy.login()
  })

  it('logs out and redirects to login', () => {
    cy.url().should('include', '/dashboard')
    cy.get('[data-cy="logout-button"]').click()
    cy.url().should('include', '/login')
    cy.window().then((win) => {
      expect(win.localStorage.getItem('user')).to.be.null
    })
  })

  it('blocks dashboard after logout', () => {
    cy.get('[data-cy="logout-button"]').click()
    cy.url().should('include', '/login')
    cy.visit('/dashboard')
    cy.url().should('include', '/login')
  })

  it('supports custom logout command', () => {
    cy.logout()
    cy.url().should('include', '/login')
  })
})



