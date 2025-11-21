import React from 'react';
import {Container, Typography, Grid, Card, CardContent, CardActions, Button, Box, Chip, useTheme, useMediaQuery,} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ScienceIcon from '@mui/icons-material/Science';
import CodeIcon from '@mui/icons-material/Code';
import './Labs.css';
const Labs = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const labWorks = [
    { id: 1, title: 'Основы React', description: 'Изучение базовых концепций React: компоненты, JSX, рендеринг.',
      difficulty: 'Начальный', duration: '2 недели', tags: ['React', 'JSX', 'Components']},
    { id: 2, title: 'Компоненты и Props', description: 'Работа с функциональными и классовыми компонентами, передача свойств.',
      difficulty: 'Начальный', duration: '1 неделя', tags: ['Props', 'Components']},
    { id: 3, title: 'Состояние и события', description: 'Управление состоянием компонентов, обработка событий.',
      difficulty: 'Средний', duration: '2 недели', tags: ['State', 'Events', 'Hooks']}
  ];
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Начальный': return 'success';
      case 'Средний': return 'warning';
      case 'Продвинутый': return 'error';
      default: return 'default';
    }
  };
  return (
    <Container maxWidth="lg" className="labs-container">
      <Box className="labs-header">
        <Typography variant={isMobile ? "h4" : "h3"} component="h1" className="labs-title">Лабораторные работы</Typography>
        <Typography variant={isMobile ? "body1" : "h6"} className="labs-subtitle">Практические задания по курсу React разработки</Typography>
      </Box>
      <Grid container spacing={3} className="labs-grid">
        {labWorks.map((lab) => (
          <Grid item xs={12} md={6} lg={4} key={lab.id}>
            <Card className="lab-card">
              <CardContent className="lab-card-content">
                <Box className="lab-header">
                  <ScienceIcon className="lab-icon" color="primary" />
                  <Chip label={lab.difficulty} color={getDifficultyColor(lab.difficulty)} size="small"/>
                </Box>
                <Typography variant="h5" component="h2" className="lab-title">{lab.title}</Typography>
                <Typography className="lab-description">{lab.description}</Typography>
                <Box className="lab-meta">
                  <Typography variant="body2" className="lab-duration">⏱️ {lab.duration}</Typography>
                </Box>
                <Box className="lab-tags">
                  {lab.tags.map((tag, index) => (
                    <Chip key={index} label={tag} variant="outlined" size="small"/>
                  ))}
                </Box>
              </CardContent>
              <CardActions className="lab-actions">
                <Button  size="small"  variant="contained" onClick={() => navigate(`/lab/${lab.id}`)} startIcon={<CodeIcon />}>Изучить</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};
export default Labs;