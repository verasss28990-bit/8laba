import React from 'react';
import { Container, Typography, Grid, Card, CardContent, CardActions, Button, Box, useTheme, useMediaQuery,} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTheme as useCustomTheme } from '../../hooks/useTheme';
import './Home.css';
const Home = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const { setSideMenuOpen } = useCustomTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const features = [
    { title: 'О себе', description: 'Узнайте больше о разработчике', path: '/about', color: '#1976d2'},
    { title: 'Профиль', description: 'Редактирование профиля пользователя', path: '/profile', color: '#dc004e'},
    { title: 'Лабораторные', description: 'Список всех лабораторных работ', action: 'openMenu', color: '#2e7d32'}
  ];
  const handleFeatureClick = (feature) => {
    if (feature.path) {
      navigate(feature.path);
    } else if (feature.action === 'openMenu') {
      setSideMenuOpen(true);
    }
  };
  return (
    <Container maxWidth="lg" className="home-container">
      <Box className="hero-section">
        <Typography variant={isMobile ? "h4" : "h3"} component="h1" className="hero-title">Добро пожаловать!</Typography>
        <Typography variant={isMobile ? "body1" : "h6"} className="hero-subtitle">Приложение на React</Typography>
      </Box>
      <Grid container spacing={3} className="features-grid">
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card className="feature-card" sx={{ borderLeft: `4px solid ${feature.color}` }}>
              <CardContent className="card-content">
                <Typography variant="h5" component="h2" className="card-title">{feature.title}</Typography>
                <Typography className="card-description">{feature.description}</Typography>
              </CardContent>
              <CardActions className="card-actions">
                <Button size="small"  variant="contained" onClick={() => handleFeatureClick(feature)}
                  className="card-button" sx={{ backgroundColor: feature.color }}>Перейти</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};
export default Home;