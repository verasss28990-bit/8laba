import React, { useState } from 'react';
import {
  BottomNavigation, BottomNavigationAction, Paper, Dialog, DialogTitle, 
  DialogContent, DialogContentText, DialogActions, Button, Snackbar, 
  Alert, useMediaQuery, useTheme, TextField, Rating, Box, Typography,
  List, ListItem, ListItemText, Divider, Chip
} from '@mui/material';
import FeedbackIcon from '@mui/icons-material/Feedback';
import SupportIcon from '@mui/icons-material/Support';
import EmailIcon from '@mui/icons-material/Email';
import InfoIcon from '@mui/icons-material/Info';
import StarIcon from '@mui/icons-material/Star';
import { useAuth } from '../../hooks/useAuth';
import { useFeedback } from '../../context/FeedbackContext';
import './Footer.css';

const Footer = () => {
  const [value, setValue] = useState(0);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [feedbackForm, setFeedbackForm] = useState({
    message: '',
    rating: 0
  });

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { user } = useAuth();
  const { addFeedback, getActiveFeedbacks } = useFeedback();
  const activeFeedbacks = getActiveFeedbacks();

  const handleAction = (newValue) => {
    setValue(newValue);
    switch (newValue) {
      case 0:
        setFeedbackOpen(true);
        break;
      case 1:
        setSupportOpen(true);
        break;
      case 2:
        window.location.href = 'mailto:support@example.com';
        setSnackbarOpen(true);
        break;
      case 3:
        setAboutOpen(true);
        break;
      default:
        break;
    }
  };

  const handleFeedbackSubmit = () => {
    if (feedbackForm.message.trim() && feedbackForm.rating > 0) {
      addFeedback({
        email: user?.email || 'anonymous@example.com',
        firstName: user?.firstName || 'Аноним',
        message: feedbackForm.message,
        rating: feedbackForm.rating
      });
      
      setFeedbackForm({ message: '', rating: 0 });
      setSnackbarOpen(true);
    }
  };

  const actions = [
    { label: 'Обратная связь', icon: <FeedbackIcon /> },
    { label: 'Поддержка', icon: <SupportIcon /> },
    { label: 'Написать нам', icon: <EmailIcon /> },
    { label: 'О приложении', icon: <InfoIcon /> },
  ];

  return (
    <>
      <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3} className="footer">
        <BottomNavigation 
          showLabels 
          value={value} 
          onChange={(e, newValue) => { handleAction(newValue); }} 
          className="bottom-navigation"
        >
          {actions.map((action, index) => (
            <BottomNavigationAction 
              key={index} 
              label={isMobile ? '' : action.label} 
              icon={action.icon} 
              className="footer-action"
            />
          ))}
        </BottomNavigation>
      </Paper>

      {/* Диалог обратной связи - просмотр и отправка */}
      <Dialog open={feedbackOpen} onClose={() => setFeedbackOpen(false)} className="feedback-dialog" maxWidth="md" fullWidth>
        <DialogTitle>Обратная связь</DialogTitle>
        <DialogContent>
          {/* Список отзывов других пользователей */}
          {activeFeedbacks.length > 0 ? (
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Отзывы пользователей ({activeFeedbacks.length})
              </Typography>
              <List className="feedbacks-list" sx={{ maxHeight: 300, overflow: 'auto' }}>
                {activeFeedbacks.map((feedback) => (
                  <ListItem key={feedback.id} divider className="feedback-item">
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                          <Typography variant="subtitle2" component="span">
                            {feedback.firstName}
                          </Typography>
                          <Chip 
                            icon={<StarIcon />} 
                            label={feedback.rating} 
                            size="small" 
                            color="primary" 
                            variant="outlined"
                          />
                        </Box>
                      }
                      secondary={
                        <>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            {feedback.message}
                          </Typography>
                          <Typography variant="caption" color="text.disabled">
                            {new Date(feedback.createdAt).toLocaleDateString('ru-RU', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </Typography>
                        </>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          ) : (
            <Box sx={{ mb: 3, textAlign: 'center', py: 2 }}>
              <Typography variant="body1" color="text.secondary">
                Пока нет отзывов. Будьте первым!
              </Typography>
            </Box>
          )}

          <Divider sx={{ my: 2 }} />

          {/* Форма для отправки нового отзыва */}
          <DialogContentText sx={{ mb: 2 }}>
            Мы ценим ваше мнение! Оставьте ваш отзыв о приложении.
          </DialogContentText>
          
          <Box sx={{ mb: 2 }}>
            <Typography component="legend" gutterBottom>Ваша оценка</Typography>
            <Rating
              value={feedbackForm.rating}
              onChange={(event, newValue) => {
                setFeedbackForm({ ...feedbackForm, rating: newValue });
              }}
              size="large"
            />
          </Box>
          
          <TextField
            margin="dense"
            label="Ваш отзыв"
            type="text"
            fullWidth
            variant="outlined"
            multiline
            rows={3}
            value={feedbackForm.message}
            onChange={(e) => setFeedbackForm({ ...feedbackForm, message: e.target.value })}
            placeholder="Расскажите, что вам понравилось или что можно улучшить..."
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setFeedbackOpen(false)}>Закрыть</Button>
          <Button 
            onClick={handleFeedbackSubmit} 
            variant="contained"
            disabled={!feedbackForm.message.trim() || feedbackForm.rating === 0}
          >
            Отправить отзыв
          </Button>
        </DialogActions>
      </Dialog>

      {/* Остальные диалоги без изменений */}
      <Dialog open={supportOpen} onClose={() => setSupportOpen(false)} className="support-dialog">
        <DialogTitle>Техническая поддержка</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Если у вас возникли технические проблемы, пожалуйста, свяжитесь с нами:
            <br /><br />
            • Email: support@example.com
            <br />
            • Телефон: +7 (999) 123-45-67
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSupportOpen(false)}>Закрыть</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={aboutOpen} onClose={() => setAboutOpen(false)} className="about-dialog">
        <DialogTitle>О приложении</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Лабораторные работы по React
            <br /><br />
            Версия: 2.0.0
            <br />
            Добавлена панель администратора и система отзывов
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAboutOpen(false)}>Закрыть</Button>
        </DialogActions>
      </Dialog>

      <Snackbar 
        open={snackbarOpen} 
        autoHideDuration={3000} 
        onClose={() => setSnackbarOpen(false)} 
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} 
        className="snackbar"
      >
        <Alert onClose={() => setSnackbarOpen(false)} severity="success" className="alert">
          Спасибо за ваш отзыв!
        </Alert>
      </Snackbar>
    </>
  );
};

export default Footer;