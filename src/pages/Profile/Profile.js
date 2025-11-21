import React, { useState, useEffect } from 'react';
import {Container, Paper, Typography, Avatar, TextField, Button, Box, Grid, Divider, Switch, FormControlLabel, useTheme, useMediaQuery, Alert, Snackbar, Card, CardContent,} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import SchoolIcon from '@mui/icons-material/School';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import { useAuth } from '../../hooks/useAuth';
import './Profile.css';
const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const { user, updateUser } = useAuth();
  const [userData, setUserData] = useState({ firstName: '', lastName: '', email: '', phone: '+7 (912) 345-67-89', studentId: '', faculty: '',
    course: '', group: ''});
  const [preferences, setPreferences] = useState({  emailNotifications: true,  smsNotifications: false });
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  useEffect(() => {
    if (user) {
      setUserData({ firstName: user.firstName || '', lastName: user.lastName || '', email: user.email || '', phone: user.phone || '+7 (912) 345-67-89',
        studentId: user.studentId || '', faculty: user.faculty || '', course: user.course || '', group: user.group || ''});}}, [user]);
  const handleInputChange = (e) => {const { name, value } = e.target; setUserData(prev => ({ ...prev, [name]: value }));};
  const handlePreferenceChange = (e) => { const { name, checked } = e.target; setPreferences(prev => ({ ...prev, [name]: checked }));};
  const handleSave = () => {const updatedUser = {...user, ...userData};
    updateUser(updatedUser); setIsEditing(false); setSnackbarOpen(true);};
  const getInitials = () => {
    return `${userData.firstName[0]}${userData.lastName[0]}`.toUpperCase();};
  const stats = [
    { label: 'Выполнено работ', value: '12', color: '#4caf50' },
    { label: 'В процессе', value: '3', color: '#ff9800' },
    { label: 'На проверке', value: '2', color: '#2196f3' }
  ];
  return (
    <Container maxWidth="lg" className="profile-container">
      <Box className="profile-header">
        <Typography variant={isMobile ? "h4" : "h3"} component="h1" className="profile-title">Профиль студента</Typography>
      </Box>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper elevation={3} className="profile-paper">
            <Box className="profile-header-section">
              <Box className={isMobile ? "profile-header-mobile" : "profile-header-desktop"}>
                <Avatar className="profile-avatar" sx={{width: isMobile ? 80 : 100, height: isMobile ? 80 : 100, backgroundColor: '#1976d2' 
                  }}>{getInitials()}
                </Avatar>
                <Box className="profile-header-info">
                  <Typography variant={isMobile ? "h5" : "h4"} className="profile-name">{userData.firstName} {userData.lastName}</Typography>
                  <Typography variant={isMobile ? "body1" : "h6"} className="profile-position">Студент • {userData.faculty}</Typography>
                  <Box className="profile-actions">
                    <Button variant="outlined" startIcon={isEditing ? <SaveIcon /> : <EditIcon />}
                      onClick={isEditing ? handleSave : () => setIsEditing(true)} className="edit-button">{isEditing ? 'Сохранить' : 'Редактировать'}
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Box>
            <Divider className="profile-divider" />
            <Typography variant="h5" className="section-title">Основная информация</Typography>
            <Grid container spacing={3} className="info-grid">
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Имя" name="firstName" value={userData.firstName} onChange={handleInputChange}
                  disabled={!isEditing}  variant={isEditing ? "outlined" : "filled"}/>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Фамилия" name="lastName" value={userData.lastName} onChange={handleInputChange}
                  disabled={!isEditing} variant={isEditing ? "outlined" : "filled"}/>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Email" type="email" name="email" value={userData.email} onChange={handleInputChange} 
                  disabled={!isEditing} variant={isEditing ? "outlined" : "filled"}
                  InputProps={{startAdornment: <EmailIcon sx={{ mr: 1, color: 'text.secondary' }} /> }}/>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Телефон" name="phone" value={userData.phone} onChange={handleInputChange} 
                  disabled={!isEditing} variant={isEditing ? "outlined" : "filled"}
                  InputProps={{startAdornment: <PhoneIcon sx={{ mr: 1, color: 'text.secondary' }} /> }}/>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Студенческий билет" name="studentId" value={userData.studentId} onChange={handleInputChange}
                  disabled={!isEditing} variant={isEditing ? "outlined" : "filled"}
                  InputProps={{startAdornment: <SchoolIcon sx={{ mr: 1, color: 'text.secondary' }} /> }}/>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Факультет" name="faculty" value={userData.faculty} onChange={handleInputChange} 
                  disabled={!isEditing} variant={isEditing ? "outlined" : "filled"}/>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Курс"  name="course" value={userData.course} onChange={handleInputChange}
                  disabled={!isEditing} variant={isEditing ? "outlined" : "filled"}/>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Группа" name="group" value={userData.group} onChange={handleInputChange}
                  disabled={!isEditing} variant={isEditing ? "outlined" : "filled"}/>
              </Grid>
            </Grid>
            <Divider className="profile-divider" />
            <Typography variant="h5" className="section-title">Настройки уведомлений</Typography>
            <Box className="preferences-section">
              <FormControlLabel
                control={
                  <Switch checked={preferences.emailNotifications} onChange={handlePreferenceChange} name="emailNotifications" color="primary"/>
                }label="Email уведомления"/>
              <FormControlLabel
                control={
                  <Switch checked={preferences.smsNotifications} onChange={handlePreferenceChange} name="smsNotifications" color="primary"/>
                }label="SMS уведомления"/>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={3} className="stats-paper">
            <Typography variant="h5" className="stats-title">Статистика обучения</Typography>
            <Box className="stats-grid">
              {stats.map((stat, index) => (
                <Card key={index} className="stat-card" sx={{ borderLeft: `4px solid ${stat.color}` }}>
                  <CardContent className="stat-content">
                    <Typography variant="h4" className="stat-value" sx={{ color: stat.color }}>{stat.value}</Typography>
                    <Typography variant="body2" className="stat-label">{stat.label}</Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
      <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={() => setSnackbarOpen(false)} className="profile-snackbar">
        <Alert onClose={() => setSnackbarOpen(false)} severity="success">Профиль успешно обновлен!</Alert>
      </Snackbar>
    </Container>
  );
};
export default Profile;