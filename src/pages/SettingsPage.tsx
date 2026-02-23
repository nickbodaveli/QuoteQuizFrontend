import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { gameApi } from '../services/api';
import { useApp } from '../context/AppContext';

const SettingsPage: React.FC = () => {
  const { user, gameMode, setGameMode, currentQuestion, setCurrentQuestion } = useApp();
  const navigate = useNavigate();
  const [selectedMode, setSelectedMode] = useState<'Binary' | 'MultipleChoice'>(gameMode);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSave = async () => {
    if (!user) return;
    setLoading(true);
    setMessage('');
    try {
      await gameApi.updateSettings(user.id, selectedMode);
      
      if (selectedMode !== gameMode && currentQuestion) {
        try {
          const updatedQuestion = await gameApi.getQuestionForQuote(
            currentQuestion.quoteId,
            selectedMode
          );
          setCurrentQuestion(updatedQuestion);
        } catch (error) {
          console.error('Failed to reload question:', error);
          setCurrentQuestion(null);
        }
      }
      
      setGameMode(selectedMode);
      setMessage('Settings saved successfully!');
      setTimeout(() => navigate('/quiz'), 1500);
    } catch (error) {
      setMessage('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">Settings</h1>
          <p className="text-center text-gray-600 mb-8">{user?.name}</p>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Game Mode</label>
              <div className="space-y-3">
                <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer ${selectedMode === 'Binary' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
                  <input
                    type="radio"
                    value="Binary"
                    checked={selectedMode === 'Binary'}
                    onChange={(e) => setSelectedMode(e.target.value as 'Binary')}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-semibold text-gray-800">Binary (Yes/No)</div>
                    <div className="text-sm text-gray-600">Answer Yes or No</div>
                  </div>
                </label>
                <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer ${selectedMode === 'MultipleChoice' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
                  <input
                    type="radio"
                    value="MultipleChoice"
                    checked={selectedMode === 'MultipleChoice'}
                    onChange={(e) => setSelectedMode(e.target.value as 'MultipleChoice')}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-semibold text-gray-800">Multiple Choice</div>
                    <div className="text-sm text-gray-600">Choose from 3 authors</div>
                  </div>
                </label>
              </div>
            </div>
            {message && (
              <div className={`p-4 rounded-lg text-center ${message.includes('success') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                {message}
              </div>
            )}
            <button
              onClick={handleSave}
              disabled={loading || selectedMode === gameMode}
              className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading ? 'Saving...' : 'Save Settings'}
            </button>
            <button
              onClick={() => navigate('/quiz')}
              className="w-full py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700"
            >
              Back to Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;