describe('Login Flow', () => {
  beforeEach(() => {
    cy.clearAuth()
    cy.visit('/login')
  })

  it('should display login form correctly', () => {
    cy.get('[data-cy="login-page"]').should('be.visible')
    cy.get('[data-cy="login-title"]').should('contain', 'Sign in to your account')
    cy.get('[data-cy="email-input"]').should('be.visible')
    cy.get('[data-cy="password-input"]').should('be.visible')
    cy.get('[data-cy="submit-button"]').should('be.visible')
    cy.get('[data-cy="signup-link"]').should('contain', 'create a new account')
    cy.get('[data-cy="demo-text"]').should('contain', 'Demo credentials: demo@example.com / password')
  })

  it('should login successfully with valid credentials', () => {
    const validUser = Cypress.env('testData')?.users?.validUser || {}
    const userEmail = validUser.email
    const userPassword = validUser.password
    expect(userEmail, 'email from cypress.env.json').to.be.a('string').and.not.be.empty
    expect(userPassword, 'password from cypress.env.json').to.be.a('string').and.not.be.empty
    
    cy.get('[data-cy="email-input"]').type(userEmail)
    cy.get('[data-cy="password-input"]').type(userPassword)
    cy.get('[data-cy="submit-button"]').click()
    
    // Should redirect to dashboard
    cy.url().should('include', '/dashboard')
    cy.get('[data-cy="dashboard-title"]').should('contain', 'Dashboard')
    cy.get('[data-cy="welcome-message"]').should('contain', 'Welcome, Demo User')
  })

  it('should show error message for invalid credentials', () => {
    const invalid = Cypress.env('testData')?.users?.invalidUser || {}
    const invalidEmail = invalid.email || 'invalid@example.com'
    const invalidPassword = invalid.password || 'wrongpassword'
    cy.get('[data-cy="email-input"]').type(invalidEmail)
    cy.get('[data-cy="password-input"]').type(invalidPassword)
    cy.get('[data-cy="submit-button"]').click()
    
    // Should show error message
    cy.get('[data-cy="error-message"]').should('be.visible')
    cy.get('[data-cy="error-text"]').should('contain', 'Invalid credentials')
    
    // Should stay on login page
    cy.url().should('include', '/login')
  })

  it('should show loading state during login', () => {
    const validUser = Cypress.env('testData')?.users?.validUser || {}
    const userEmail = validUser.email
    const userPassword = validUser.password
    expect(userEmail, 'email from cypress.env.json').to.be.a('string').and.not.be.empty
    expect(userPassword, 'password from cypress.env.json').to.be.a('string').and.not.be.empty
    cy.get('[data-cy="email-input"]').type(userEmail)
    cy.get('[data-cy="password-input"]').type(userPassword)
    cy.get('[data-cy="submit-button"]').click()
    
    // Button should show loading state
    cy.get('[data-cy="submit-button"]').should('contain', 'Signing in...')
    cy.get('[data-cy="submit-button"]').should('be.disabled')
  })

  it('should clear error message when user starts typing', () => {
    // First, trigger an error
    cy.get('[data-cy="email-input"]').type('invalid@example.com')
    cy.get('[data-cy="password-input"]').type('wrongpassword')
    cy.get('[data-cy="submit-button"]').click()
    
    // Verify error is shown
    cy.get('[data-cy="error-message"]').should('be.visible')
    
    // Start typing in email field
    cy.get('[data-cy="email-input"]').clear().type('new@example.com')
    
    // Error should be cleared
    cy.get('[data-cy="error-message"]').should('not.exist')
  })

  it('should validate required fields', () => {
    // Try to submit empty form
    cy.get('[data-cy="submit-button"]').click()
    
    // Should show browser validation messages
    cy.get('[data-cy="email-input"]').then($input => {
      expect($input[0].validationMessage).to.not.be.empty
    })
    cy.get('[data-cy="password-input"]').then($input => {
      expect($input[0].validationMessage).to.not.be.empty
    })
  })

  it('should navigate to signup page when clicking signup link', () => {
    cy.get('[data-cy="signup-link"]').click()
    cy.url().should('include', '/signup')
  })

  it('should use custom login command', () => {
    cy.login()
    cy.url().should('include', '/dashboard')
  })

  it('should have proper form structure and accessibility', () => {
    // Check form structure
    cy.get('[data-cy="login-form"]').should('be.visible')
    cy.get('[data-cy="form-fields"]').should('be.visible')
    cy.get('[data-cy="email-field"]').should('be.visible')
    cy.get('[data-cy="password-field"]').should('be.visible')
    
    // Check input attributes
    cy.get('[data-cy="email-input"]').should('have.attr', 'type', 'email')
    cy.get('[data-cy="email-input"]').should('have.attr', 'required')
    cy.get('[data-cy="password-input"]').should('have.attr', 'type', 'password')
    cy.get('[data-cy="password-input"]').should('have.attr', 'required')
    
    // Check button attributes
    cy.get('[data-cy="submit-button"]').should('have.attr', 'type', 'submit')
  })

  it('should handle form submission with proper validation', () => {
    // Test with empty fields
    cy.get('[data-cy="submit-button"]').click()
    cy.url().should('include', '/login')
    
    // Test with only email
    const validUser = Cypress.env('testData')?.users?.validUser || {}
    const userEmail = validUser.email
    expect(userEmail, 'email from cypress.env.json').to.be.a('string').and.not.be.empty
    cy.get('[data-cy="email-input"]').type(userEmail)
    cy.get('[data-cy="submit-button"]').click()
    cy.url().should('include', '/login')
    
    // Test with only password
    cy.get('[data-cy="email-input"]').clear()
    const userPassword = validUser.password
    expect(userPassword, 'password from cypress.env.json').to.be.a('string').and.not.be.empty
    cy.get('[data-cy="password-input"]').type(userPassword)
    cy.get('[data-cy="submit-button"]').click()
    cy.url().should('include', '/login')
  })

  it('should maintain form state during navigation', () => {
    // Fill form partially
    cy.get('[data-cy="email-input"]').type('demo@example.com')
    
    // Navigate to signup and back
    cy.get('[data-cy="signup-link"]').click()
    cy.url().should('include', '/signup')
    cy.visit('/login')
    
    // Form should be cleared
    cy.get('[data-cy="email-input"]').should('have.value', '')
  })
})



