import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useApp();

  if (location.pathname === '/' || location.pathname === '/register') {
    return null;
  }

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/')}
              className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition"
            >
              QuoteQuiz
            </button>
          </div>
          
          <div className="flex items-center space-x-4">
            {user && (
              <>
                <button
                  onClick={() => navigate('/quiz')}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    location.pathname === '/quiz'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Quiz
                </button>
                <button
                  onClick={() => navigate('/history')}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    location.pathname === '/history'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  History
                </button>
                <button
                  onClick={() => navigate('/settings')}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    location.pathname === '/settings'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Settings
                </button>
                <button
                    onClick={() => navigate('/admin/users')}
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                        location.pathname === '/admin/users'
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                    >
                    Users
                    </button>
                    <button
                    onClick={() => navigate('/admin/quotes')}
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                        location.pathname === '/admin/quotes'
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                    >
                    Quotes
                    </button>
                <span className="text-sm text-gray-600 border-l pl-4 ml-2">
                  {user.name}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;