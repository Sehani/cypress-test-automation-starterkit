describe('Dashboard Functionality', () => {
  beforeEach(() => {
    cy.clearAuth()
    cy.login()
  })

  it('displays dashboard and welcome message', () => {
    cy.url().should('include', '/dashboard')
    cy.get('[data-cy="dashboard-page"]').should('be.visible')
    cy.get('[data-cy="dashboard-title"]').should('contain', 'Dashboard')
    cy.get('[data-cy="welcome-message"]').should('contain', 'Demo User')
  })

  it('shows user info', () => {
    cy.get('[data-cy="user-email"]').should('contain', 'demo@example.com')
  })

  it('persists session on refresh', () => {
    cy.reload()
    cy.url().should('include', '/dashboard')
    cy.get('[data-cy="welcome-message"]').should('contain', 'Demo User')
  })

  it('logs out from dashboard', () => {
    cy.get('[data-cy="logout-button"]').click()
    cy.url().should('include', '/login')
  })
})



