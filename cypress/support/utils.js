// Essential utility functions for Cypress tests

/**
 * Generate test user data
 */
Cypress.Commands.add('generateTestUser', (overrides = {}) => {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substring(7)
  
  const defaultUser = {
    name: `Test User ${random}`,
    email: `test${timestamp}@example.com`,
    password: 'TestPassword123!',
    confirmPassword: 'TestPassword123!'
  }
  
  return { ...defaultUser, ...overrides }
})