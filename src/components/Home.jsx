import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white" data-cy="home-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center min-h-screen text-center" data-cy="home-content">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6" data-cy="home-title">
            Welcome to Auth Flow
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl" data-cy="home-description">
            A complete React authentication system with login, signup, and protected routes.
            Built with React, Tailwind CSS, and React Router.
          </p>
          <div className="flex flex-col sm:flex-row gap-4" data-cy="home-actions">
            <Link
              to="/login"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition duration-200"
              data-cy="login-link"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="bg-white hover:bg-gray-50 text-indigo-600 font-bold py-3 px-8 rounded-lg text-lg border-2 border-indigo-600 transition duration-200"
              data-cy="signup-link"
            >
              Sign Up
            </Link>
          </div>
          <div className="mt-12 p-6 bg-white rounded-lg shadow-lg max-w-md" data-cy="demo-credentials">
            <h3 className="text-lg font-semibold text-gray-900 mb-4" data-cy="demo-title">Demo Credentials</h3>
            <div className="text-left space-y-2" data-cy="demo-info">
              <p className="text-sm text-gray-600" data-cy="demo-email">
                <strong>Email:</strong> demo@example.com
              </p>
              <p className="text-sm text-gray-600" data-cy="demo-password">
                <strong>Password:</strong> password
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
