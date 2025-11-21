import React, { useState } from 'react';
import { Container, Paper, TextField, Button, Typography, Box, Link, Alert, useTheme, useMediaQuery,} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Auth.css';
const Register = () => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '', confirmPassword: ''});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const handleChange = (e) => {setFormData({...formData,[e.target.name]: e.target.value});};
  const handleSubmit = async (e) => { e.preventDefault(); setError('');
    if (formData.password !== formData.confirmPassword) {return setError('Пароли не совпадают');}
    setLoading(true);
    try {
      if (formData.firstName && formData.lastName && formData.email && formData.password) {
        const userData = { id: Date.now(), email: formData.email, firstName: formData.firstName, lastName: formData.lastName,
          studentId: `STU-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`, faculty: 'Прикладная математика и информатика',
          course: '1 курс',group: '4.230-1'};
        register(userData);
        navigate('/');
      } else {
        setError('Заполните все поля');
      }
    } catch (err) {
      setError('Ошибка регистрации');
    } finally {
      setLoading(false);
    }
  };
  return (
    <Container component="main" maxWidth="xs" className="auth-container">
      <Paper elevation={3} className="auth-paper">
        <Box className="auth-header">
          <Typography component="h1" variant={isMobile ? "h4" : "h3"} className="auth-title">Регистрация</Typography>
          <Typography variant="body1" className="auth-subtitle">Создайте новый аккаунт</Typography>
        </Box>
        {error && (<Alert severity="error" className="auth-alert">{error}</Alert>)}
        <Box component="form" onSubmit={handleSubmit} className="auth-form">
          <TextField margin="normal" required fullWidth id="firstName" label="Имя" name="firstName" autoComplete="given-name"
            autoFocus value={formData.firstName} onChange={handleChange} className="auth-field"/>
          <TextField margin="normal" required fullWidth id="lastName" label="Фамилия" name="lastName" autoComplete="family-name"
            value={formData.lastName} onChange={handleChange} className="auth-field"/>
          <TextField margin="normal" required fullWidth id="email" label="Email" name="email" autoComplete="email"
            value={formData.email} onChange={handleChange} className="auth-field"/>
          <TextField margin="normal" required fullWidth name="password" label="Пароль" type="password" id="password" autoComplete="new-password"
            value={formData.password} onChange={handleChange} className="auth-field"/>
          <TextField margin="normal" required fullWidth name="confirmPassword" label="Подтвердите пароль" type="password"
            id="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="auth-field"/>
          <Button type="submit" fullWidth variant="contained" className="auth-button" disabled={loading}>
            {loading ? 'Регистрация...' : 'Зарегистрироваться'}</Button>
          <Box className="auth-links">
            <Link component={RouterLink} to="/login" variant="body2">Уже есть аккаунт? Войдите</Link>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};
export default Register;