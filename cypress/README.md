# Cypress E2E Testing

This directory contains the end-to-end test suite for the React Authentication Starter Kit.

## Test Structure

```
cypress/
├── e2e/
│   ├── auth/
│   │   ├── login.cy.js      # Login flow tests
│   │   └── logout.cy.js     # Logout flow tests
│   └── dashboard/
│       └── dashboard.cy.js  # Dashboard functionality tests
├── fixtures/
│   └── testData.json        # Test data
└── support/
    ├── commands.js          # Custom commands (login, logout, clearAuth)
    ├── assertions.js        # Custom assertions
    ├── utils.js            # Utility functions
    └── e2e.js              # Global configuration
```

## Running Tests

### Prerequisites
1. Start the development server: `npm run dev`
2. Ensure app is running at `http://localhost:5173`

### Commands

```bash
# Open Cypress Test Runner (interactive)
npm run cypress:open

# Run tests headlessly
npm run cypress:run
```

## Test Coverage

### Authentication Tests
- **Login Flow** (`auth/login.cy.js`)
  - Form display validation
  - Successful login with valid credentials
  - Error handling for invalid credentials
  - Navigation to signup page
  - Custom login command usage

- **Logout Flow** (`auth/logout.cy.js`)
  - Successful logout and redirect
  - Dashboard access blocking after logout
  - Custom logout command usage

### Dashboard Tests
- **Dashboard Functionality** (`dashboard/dashboard.cy.js`)
  - Dashboard display and welcome message
  - User information display
  - Session persistence on refresh
  - Logout functionality

## Custom Commands

### Authentication Commands
```javascript
// Login with default credentials from cypress.env.json
cy.login()

// Logout from dashboard
cy.logout()

// Clear authentication state
cy.clearAuth()
```

### Custom Assertions
```javascript
// Check localStorage has user data
cy.shouldHaveInLocalStorage('user')

// Check element visibility
cy.shouldBeVisible('[data-cy="element"]')
```

## Test Data

Test data is stored in `fixtures/testData.json`:
```json
{
  "testData": {
    "users": {
      "validUser": {
        "email": "demo@example.com",
        "password": "password"
      }
    }
  }
}
```

Place this in `cypress.env.json` at the project root. You can also add `users.invalidUser` for negative tests.

## Best Practices

1. **Test Isolation**: Each test clears authentication state
2. **Data Attributes**: Use `data-cy` attributes for reliable element selection
3. **Custom Commands**: Reuse authentication flows with custom commands
4. **Error Handling**: Test both success and failure scenarios

## Troubleshooting

### Common Issues

1. **App Not Running**
   ```bash
   # Check if app is accessible
   curl http://localhost:5173
   ```

2. **Test Timeouts**
   - Ensure development server is running
   - Check for console errors in the app

3. **Element Not Found**
   - Verify `data-cy` attributes exist in components
   - Check if elements are visible and not hidden

## Configuration

Global test configuration is in `support/e2e.js`:
- Error handling for uncaught exceptions
- Global beforeEach hook for test setup
- Viewport configuration (1280x720)

