export interface User {
  id: string;
  name: string;
  email: string;
  status: string;
  gameMode: string;
  createdAt: string;
}

export interface QuizQuestion {
  quoteId: string;
  quoteText: string;
  options: string[];
  model: string;
}

export interface AnswerResult {
  isCorrect: boolean;
  correctAnswer: string;
}

export interface Quote {
  id: string;
  text: string;
  author: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error: string | null;
}
