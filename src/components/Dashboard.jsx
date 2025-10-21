import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50" data-cy="dashboard-page">
      <nav className="bg-white shadow" data-cy="dashboard-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center" data-cy="nav-header">
              <h1 className="text-xl font-semibold text-gray-900" data-cy="dashboard-title">Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4" data-cy="nav-actions">
              <span className="text-sm text-gray-700" data-cy="welcome-message">Welcome, {user?.name}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                data-cy="logout-button"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8" data-cy="dashboard-main">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-4 border-dashed border-gray-200 rounded-lg h-96 flex items-center justify-center" data-cy="dashboard-content">
            <div className="text-center" data-cy="welcome-section">
              <h2 className="text-2xl font-bold text-gray-900 mb-4" data-cy="welcome-title">
                Welcome to your Dashboard!
              </h2>
              <p className="text-gray-600 mb-4" data-cy="user-info">
                You have successfully logged in as <strong data-cy="user-email">{user?.email}</strong>
              </p>
              <div className="bg-green-50 border border-green-200 rounded-md p-4" data-cy="success-message">
                <p className="text-sm text-green-800" data-cy="success-text">
                  🎉 Authentication flow is working perfectly!
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
