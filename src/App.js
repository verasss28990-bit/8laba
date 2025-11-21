import React, { useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './AppRoutes';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { FeedbackProvider } from './context/FeedbackContext';
import { useTheme } from './hooks/useTheme';
import './App.css';

function AppContent() {
  const { darkMode } = useTheme();
  
  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#1976d2',
      },
      secondary: {
        main: '#dc004e',
      },
    },
  });

  // Очистка старых автоматических отзывов при первом запуске
  useEffect(() => {
    const feedbacks = localStorage.getItem('feedbacks');
    if (feedbacks) {
      try {
        const parsedFeedbacks = JSON.parse(feedbacks);
        // Проверяем, есть ли старые автоматические отзывы и удаляем их
        const hasOldAutoFeedbacks = parsedFeedbacks.some(fb => 
          fb.email === 'user@example.com' || fb.email === 'student@university.ru'
        );
        
        if (hasOldAutoFeedbacks) {
          // Оставляем только реальные отзывы (не автоматические)
          const realFeedbacks = parsedFeedbacks.filter(fb => 
            fb.email !== 'user@example.com' && fb.email !== 'student@university.ru'
          );
          localStorage.setItem('feedbacks', JSON.stringify(realFeedbacks));
        }
      } catch (error) {
        console.error('Error cleaning old feedbacks:', error);
      }
    }
  }, []);

  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div className="app">
          <AppRoutes />
        </div>
      </Router>
    </MuiThemeProvider>
  );
}

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <FeedbackProvider>
          <AppContent />
        </FeedbackProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;