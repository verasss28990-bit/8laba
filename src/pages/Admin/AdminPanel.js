import React, { useState } from 'react';
import {
  Container,
  Tabs,
  Tab,
  Box,
  Typography,
  Paper,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import UsersTable from './UsersTable';
import FeedbackTable from './FeedbackTable';
import './Admin.css';

const TabPanel = ({ children, value, index, ...other }) => {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`admin-tabpanel-${index}`}
      aria-labelledby={`admin-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
};

const AdminPanel = () => {
  const [currentTab, setCurrentTab] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  return (
    <Container maxWidth="xl" className="admin-container">
      <Box className="admin-header">
        <Typography variant={isMobile ? "h4" : "h3"} component="h1" className="admin-title">
          Панель администратора
        </Typography>
        <Typography variant="body1" className="admin-subtitle">
          Управление пользователями и обратной связью
        </Typography>
      </Box>

      <Paper elevation={3} className="admin-paper">
        <Tabs
          value={currentTab}
          onChange={handleTabChange}
          variant={isMobile ? "scrollable" : "standard"}
          scrollButtons={isMobile ? "auto" : false}
          className="admin-tabs"
        >
          <Tab label="Пользователи" />
          <Tab label="Обратная связь" />
        </Tabs>

        <TabPanel value={currentTab} index={0}>
          <UsersTable />
        </TabPanel>

        <TabPanel value={currentTab} index={1}>
          <FeedbackTable />
        </TabPanel>
      </Paper>
    </Container>
  );
};

export default AdminPanel;