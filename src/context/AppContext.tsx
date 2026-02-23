import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, QuizQuestion } from '../types';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  gameMode: 'Binary' | 'MultipleChoice';
  setGameMode: (mode: 'Binary' | 'MultipleChoice') => void;
  currentQuestion: QuizQuestion | null;
  setCurrentQuestion: (question: QuizQuestion | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [gameMode, setGameMode] = useState<'Binary' | 'MultipleChoice'>(() => {
    const saved = localStorage.getItem('gameMode');
    return (saved as 'Binary' | 'MultipleChoice') || 'Binary';
  });

  const [currentQuestion, setCurrentQuestion] = useState<QuizQuestion | null>(null);

  useEffect(() => {
    if (user) localStorage.setItem('currentUser', JSON.stringify(user));
    else localStorage.removeItem('currentUser');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('gameMode', gameMode);
  }, [gameMode]);

  return (
    <AppContext.Provider value={{ 
      user, 
      setUser, 
      gameMode, 
      setGameMode,
      currentQuestion,
      setCurrentQuestion
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};