# React Authentication Starter Kit

A complete React authentication system with comprehensive e2e testing, built with Vite, Tailwind CSS, and Cypress.

## Features

- 🔐 **Complete Authentication Flow** - Login, signup, and protected routes
- 🎨 **Modern UI** - Responsive design with Tailwind CSS
- 🧪 **E2E Testing** - Comprehensive Cypress test suite with custom commands
- 🛡️ **Protected Routes** - Authentication guards and automatic redirects
- 📱 **Mobile Responsive** - Works seamlessly across all devices

## Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone and install
git clone <repository-url>
cd starter-kit
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see the app.

## Test Environment

### cypress.env.json

Store test-only configuration and credentials in `cypress.env.json` at the project root:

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

The test suite uses these values via `Cypress.env`. Avoid hardcoding credentials in tests.

Notes:
- Do not commit real secrets. `cypress.env.json` is typically gitignored.
- You can add additional users such as `invalidUser` for negative tests.
- In CI, you can override env values with `CYPRESS_` prefixed variables or a separate `cypress.config.js` setup.

## Available Routes

- `/` - Home page with navigation
- `/login` - Login form with validation
- `/signup` - Registration form with validation
- `/dashboard` - Protected dashboard (requires authentication)

## Testing

### Run E2E Tests

```bash
# Open Cypress Test Runner (interactive mode)
npm run cypress:open

# Run tests headlessly (CI mode)
npm run cypress:run
```

### Test Coverage

The test suite covers:
- **Authentication Flow** - Login, logout, and session management
- **Dashboard Functionality** - User info display and navigation
- **Form Validation** - Error handling and user feedback
- **Protected Routes** - Access control and redirects

See [cypress/README.md](./cypress/README.md) for detailed testing documentation.

## Project Structure

```
src/
├── components/
│   ├── Home.jsx              # Landing page
│   ├── LoginForm.jsx         # Login form with validation
│   ├── SignupForm.jsx        # Registration form with validation
│   ├── Dashboard.jsx         # Protected dashboard
│   └── ProtectedRoute.jsx    # Route protection wrapper
├── contexts/
│   └── AuthContext.jsx       # Authentication state management
├── App.jsx                   # Main app with routing
└── main.jsx                  # Application entry point

cypress/
├── e2e/
│   ├── auth/                 # Authentication tests
│   └── dashboard/            # Dashboard tests
├── fixtures/                 # Test data
└── support/                  # Custom commands and utilities
```

## Development Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run cypress:open # Open Cypress Test Runner
npm run cypress:run  # Run Cypress tests headlessly
```

## Tech Stack

- **React 18** - Frontend framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Cypress** - End-to-end testing
- **Context API** - State management

## Authentication Flow

1. **Home Page** - Users can navigate to login or signup
2. **Login** - Users sign in with email/password
3. **Signup** - New users create accounts with validation
4. **Dashboard** - Authenticated users access protected content
5. **Logout** - Users sign out and return to home

## Customization

### Styling
- Modify Tailwind classes in components
- Update color scheme in `tailwind.config.js`
- Add custom CSS in `src/index.css`

### Authentication
To integrate with a real backend:
1. Replace mock authentication in `AuthContext.jsx`
2. Add API calls to authentication endpoints
3. Update error handling for real API responses
4. Implement proper token refresh logic

### Testing
- Add new test files in `cypress/e2e/`
- Create custom commands in `cypress/support/commands.js`
- Store credentials and test users in `cypress.env.json` (not in fixtures)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `npm run cypress:run`
5. Submit a pull request

