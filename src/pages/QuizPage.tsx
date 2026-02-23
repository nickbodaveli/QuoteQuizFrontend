import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { gameApi } from '../services/api';
import { useApp } from '../context/AppContext';
import type { AnswerResult } from '../types';

const QuizPage: React.FC = () => {
  const { user, gameMode, currentQuestion, setCurrentQuestion } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [result, setResult] = useState<AnswerResult | null>(null);

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    if (!currentQuestion) {
      loadQuestion();
    }
  }, [user, navigate, currentQuestion]);

  const loadQuestion = async () => {
    setLoading(true);
    setAnswered(false);
    setResult(null);
    try {
      const q = await gameApi.getQuestion(gameMode);
      setCurrentQuestion(q);
    } catch (error) {
      console.error('Failed to load question:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = async (answer: string, isYes: boolean | null = null) => {
    if (!user || !currentQuestion || answered) return;
    setLoading(true);
    try {
      const res = await gameApi.submitAnswer(user.id, currentQuestion.quoteId, answer, isYes);
      setResult(res);
      setAnswered(true);
    } catch (error) {
      console.error('Failed to submit answer:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !currentQuestion) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">QuoteQuiz</h1>
              <p className="text-gray-600">Welcome, {user?.name}!</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Mode: {gameMode}</div>
            </div>
          </div>
        </div>
        {currentQuestion && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Who Said It?</h2>
            <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-white p-6 rounded-lg mb-6">
              <p className="text-lg italic">"{currentQuestion.quoteText}"</p>
            </div>
            {!answered ? (
              <>
                {gameMode === 'Binary' ? (
                  <div>
                    <p className="text-center text-lg mb-4">
                      Is this by <strong>{currentQuestion.options[0]}</strong>?
                    </p>
                    <div className="flex gap-4 justify-center">
                      <button
                        onClick={() => handleAnswer(currentQuestion.options[0], true)}
                        disabled={loading}
                        className="px-8 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 disabled:bg-gray-400"
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => handleAnswer(currentQuestion.options[0], false)}
                        disabled={loading}
                        className="px-8 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 disabled:bg-gray-400"
                      >
                        No
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-center text-lg mb-4 font-semibold">Choose the correct author:</p>
                    {currentQuestion.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswer(option, null)}
                        disabled={loading}
                        className="w-full px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 disabled:bg-gray-400 text-left"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div>
                {result && (
                  <div className={`text-center p-6 rounded-lg mb-4 ${result.isCorrect ? 'bg-green-50 border-2 border-green-500' : 'bg-red-50 border-2 border-red-500'}`}>
                    <h3 className={`text-2xl font-bold mb-2 ${result.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                      {result.isCorrect ? '✓ Correct!' : '✗ Wrong!'}
                    </h3>
                    <p className="text-lg text-gray-700">
                      The correct answer is: <strong>{result.correctAnswer}</strong>
                    </p>
                  </div>
                )}
                <button
                  onClick={loadQuestion}
                  className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
                >
                  Next Question
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizPage;