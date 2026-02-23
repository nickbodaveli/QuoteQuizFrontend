import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const HomePage: React.FC = () => {
  const { user } = useApp();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full text-center">
        <h1 className="text-4xl font-bold mb-2 text-gray-800">QuoteQuiz</h1>
        <p className="text-lg text-gray-600 mb-8">C# & .NET Quotes Challenge</p>
        
        {user ? (
          <div>
            <p className="text-gray-700 mb-6">
              Welcome back, <strong>{user.name}</strong>!
            </p>
            <div className="space-y-3">
              <button
                onClick={() => navigate('/quiz')}
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
              >
                Continue Quiz
              </button>
              <button
                onClick={() => navigate('/history')}
                className="w-full py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition"
              >
                View History
              </button>
              <button
                onClick={() => navigate('/login')}
                className="w-full py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition"
              >
                Switch Player
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="space-y-3">
              <button
                onClick={() => navigate('/login')}
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
              >
                Login
              </button>
              <button
                onClick={() => navigate('/register')}
                className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
              >
                Register
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;