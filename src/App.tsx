import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import QuizPage from './pages/QuizPage';
import SettingsPage from './pages/SettingsPage';
import GameHistoryPage from './pages/GameHistoryPage';
import UsersManagementPage from './pages/UsersManagementPage';
import QuotesManagementPage from './pages/QuotesManagementPage';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/history" element={<GameHistoryPage />} />
          <Route path="/admin/users" element={<UsersManagementPage />} />
          <Route path="/admin/quotes" element={<QuotesManagementPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
