// Essential e2e support configuration

// Import essential commands and utilities
import './commands'
import './utils'
import './assertions'

// Global error handling
Cypress.on('uncaught:exception', (err, runnable) => {
  // Handle specific errors that shouldn't fail tests
  if (err.message.includes('ResizeObserver loop limit exceeded') ||
      err.message.includes('Non-Error promise rejection captured') ||
      err.message.includes('Script error')) {
    return false
  }
  
  // Let other errors fail the test
  return true
})

// Global beforeEach hook
beforeEach(() => {
  // Clear cookies and localStorage
  cy.clearCookies()
  cy.clearLocalStorage()
  
  // Set consistent viewport
  cy.viewport(1280, 720)
})