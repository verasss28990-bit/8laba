import React, { useState } from 'react';
import { Container, Paper, TextField, Button, Typography, Box, Link, Alert, useTheme, useMediaQuery,} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Auth.css';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (formData.email && formData.password) {
        // Для демонстрации - специальные учетные записи
        let userData;
        
        if (formData.email === 'admin@example.com') {
          userData = {
            id: 1,
            email: formData.email,
            firstName: 'Admin',
            lastName: 'User',
            role: 'admin',
            studentId: 'ADMIN-001',
            faculty: 'Администрация',
            course: '-',
            group: '-',
            status: 'active'
          };
        } else {
          userData = {
            id: Date.now(),
            email: formData.email,
            firstName: 'User',
            lastName: 'Demo',
            role: 'user',
            studentId: `STU-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`,
            faculty: 'Прикладная математика и информатика',
            course: '3 курс',
            group: '4.205-1',
            status: 'active'
          };
        }

        login(userData);
        navigate(userData.role === 'admin' ? '/admin' : '/');
      } else {
        setError('Пожалуйста, заполните все поля');
      }
    } catch (err) {
      setError('Ошибка входа. Проверьте данные.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container component="main" maxWidth="xs" className="auth-container">
      <Paper elevation={3} className="auth-paper">
        <Box className="auth-header">
          <Typography component="h1" variant={isMobile ? "h4" : "h3"} className="auth-title">
            Вход
          </Typography>
          <Typography variant="body1" className="auth-subtitle">
            Войдите в свой аккаунт
          </Typography>
          <Box sx={{ mt: 2, p: 2, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
            <Typography variant="body2" color="textSecondary">
              Для теста используйте:
              <br />
              Админ: admin@example.com / любой пароль
              <br />
              Пользователь: user@example.com / любой пароль
            </Typography>
          </Box>
        </Box>
        
        {error && (
          <Alert severity="error" className="auth-alert">
            {error}
          </Alert>
        )}
        
        <Box component="form" onSubmit={handleSubmit} className="auth-form">
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email"
            name="email"
            autoComplete="email"
            autoFocus
            value={formData.email}
            onChange={handleChange}
            className="auth-field"
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Пароль"
            type="password"
            id="password"
            autoComplete="current-password"
            value={formData.password}
            onChange={handleChange}
            className="auth-field"
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            className="auth-button"
            disabled={loading}
          >
            {loading ? 'Вход...' : 'Войти'}
          </Button>
          <Box className="auth-links">
            <Link component={RouterLink} to="/register" variant="body2">
              Нет аккаунта? Зарегистрируйтесь
            </Link>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default Login;