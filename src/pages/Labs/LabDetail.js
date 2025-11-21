import React from 'react';
import { Container, Paper, Typography, Box, Button, Stepper, Step, StepLabel, Chip, List, ListItem, ListItemIcon, ListItemText, Divider, useTheme, useMediaQuery,} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import ScienceIcon from '@mui/icons-material/Science';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import './Labs.css';
const LabDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const labDetails = {
    1: {
      title: 'Лабораторная работа 1 - Основы React',
      description: 'Изучение базовых концепций React и создание первого приложения.',
      objective: 'Понять основные принципы React, научиться создавать компоненты и работать с JSX.',
      duration: '2 недели',
      difficulty: 'Начальный',
      tasks: [
        'Создать React приложение',
        'Изучить структуру JSX',
        'Создать функциональные компоненты',
        'Настроить базовую стилизацию'
      ],
      steps: [
        'Настройка окружения',
        'Изучение JSX',
        'Создание компонентов',
        'Стилизация'
      ],
      technologies: ['React', 'JSX', 'JavaScript', 'HTML', 'CSS']
    },
    2: {
      title: 'Лабораторная работа 2 - Компоненты и Props',
      description: 'Глубокая работа с компонентами и передачей данных через props.',
      objective: 'Освоить создание переиспользуемых компонентов и передачу данных между ними.',
      duration: '1 неделя',
      difficulty: 'Начальный',
      tasks: [
        'Создать компонент с передачей props',
        'Реализовать компонент с детьми',
        'Использовать prop-types для валидации'
      ],
      steps: [
        'Работа с Props',
        'Композиция компонентов',
        'Валидация Props'
      ],
      technologies: ['React', 'Props', 'PropTypes', 'Components']
    }
  };
  const lab = labDetails[id];
  if (!lab) {
    return (
      <Container maxWidth="md" className="lab-detail-container">
        <Paper className="lab-not-found">
          <Typography variant="h4">Лабораторная работа не найдена</Typography>
          <Button  variant="contained"  onClick={() => navigate('/labs')}>Вернуться к списку</Button>
        </Paper>
      </Container>
    );
  }
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Начальный': return 'success';
      case 'Средний': return 'warning';
      case 'Продвинутый': return 'error';
      default: return 'default';
    }
  };
  return (
    <Container maxWidth="lg" className="lab-detail-container">
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/labs')} sx={{ mb: 2 }}>Назад к списку</Button>
      <Paper elevation={3} className="lab-detail-paper">
        <Box className="lab-detail-header">
          <Box className="lab-title-section">
            <Typography variant={isMobile ? "h4" : "h3"} component="h1" className="lab-detail-title">{lab.title}</Typography>
            <Box className="lab-meta-info">
              <Chip label={lab.difficulty} color={getDifficultyColor(lab.difficulty)}/>
              <Chip  label={`⏱️ ${lab.duration}`} variant="outlined"/>
            </Box>
          </Box>
        </Box>
        <Divider sx={{ my: 3 }} />
        <Box className="lab-content">
          <Box className="lab-section">
            <Typography variant="h5" className="section-title">Описание</Typography>
            <Typography variant="body1" className="section-content">{lab.description}</Typography>
          </Box>
          <Box className="lab-section">
            <Typography variant="h5" className="section-title">Цель работы</Typography>
            <Typography variant="body1" className="section-content">{lab.objective}</Typography>
          </Box>
          <Box className="lab-section">
            <Typography variant="h5" className="section-title">Этапы выполнения</Typography>
            <Stepper activeStep={-1} orientation={isMobile ? "vertical" : "horizontal"} className="lab-stepper">
              {lab.steps.map((step, index) => (
                <Step key={index}>
                  <StepLabel>{step}</StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>
          <Box className="lab-section">
            <Typography variant="h5" className="section-title">Задания</Typography>
            <List className="tasks-list">
              {lab.tasks.map((task, index) => (
                <ListItem key={index} className="task-item">
                  <ListItemIcon>
                    <CheckCircleIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText primary={task} />
                </ListItem>
              ))}
            </List>
          </Box>
          <Box className="lab-section">
            <Typography variant="h5" className="section-title">Используемые технологии</Typography>
            <Box className="technologies-list">
              {lab.technologies.map((tech, index) => (
                <Chip key={index} label={tech} variant="outlined" color="primary"/>
              ))}
            </Box>
          </Box>
        </Box>
        <Box className="lab-actions-section">
          <Button  variant="contained"  size="large" startIcon={<ScienceIcon />}>Начать выполнение</Button>
        </Box>
      </Paper>
    </Container>
  );
};
export default LabDetail;