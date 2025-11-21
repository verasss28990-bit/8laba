import React, { useState } from 'react';
import {
  AppBar, Toolbar, Typography, IconButton, Switch, Button, 
  useMediaQuery, useTheme as useMuiTheme, Menu, MenuItem, Box,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import { useAuth } from '../../hooks/useAuth';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const muiTheme = useMuiTheme();
  const { darkMode, toggleTheme, setSideMenuOpen } = useTheme();
  const { user, logout } = useAuth();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState(null);
  const [userMenuAnchor, setUserMenuAnchor] = useState(null);

  const menuItems = [
    { text: 'Главная', path: '/' },
    { text: 'О себе', path: '/about' },
    { text: 'Лабораторные', path: '/labs' },
  ];

  // Добавляем админку в меню если пользователь админ
  if (user?.role === 'admin') {
    menuItems.push({ text: 'Админпанель', path: '/admin' });
  }

  const handleMobileMenuOpen = (e) => {
    setMobileMenuAnchor(e.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuAnchor(null);
  };

  const handleUserMenuOpen = (e) => {
    setUserMenuAnchor(e.currentTarget);
  };

  const handleUserMenuClose = () => {
    setUserMenuAnchor(null);
  };

  const handleMenuClick = (path) => {
    navigate(path);
    handleMobileMenuClose();
  };

  const handleProfileClick = () => {
    navigate('/profile');
    handleUserMenuClose();
  };

  const handleAdminClick = () => {
    navigate('/admin');
    handleUserMenuClose();
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    handleUserMenuClose();
  };

  const toggleSideMenu = () => {
    setSideMenuOpen(true);
  };

  return (
    <AppBar position="static" className="header">
      <Toolbar>
        <IconButton 
          size="large" 
          edge="start" 
          color="inherit" 
          aria-label="menu" 
          className="menu-button" 
          onClick={toggleSideMenu}
        >
          <MenuIcon />
        </IconButton>
        
        <Typography variant="h6" component="div" className="header-title">
          Учебный портал
        </Typography>

        {!isMobile && (
          <div className="desktop-nav">
            {menuItems.map((item) => (
              <Button
                key={item.path}
                color="inherit"
                onClick={() => navigate(item.path)}
                className={`nav-button ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.text}
              </Button>
            ))}
          </div>
        )}

        <Box sx={{ flexGrow: 1 }} />

        <div className="theme-switch">
          <Switch 
            checked={darkMode} 
            onChange={toggleTheme} 
            color="default" 
            className="theme-toggle"
          />
          <Typography variant="body2" className="theme-label">
            {darkMode ? 'Тёмная' : 'Светлая'}
          </Typography>
        </div>

        <div className="user-section">
          {!isMobile ? (
            <>
              <Button 
                color="inherit" 
                startIcon={<AccountCircleIcon />}
                onClick={handleUserMenuOpen}
                className="user-button"
              >
                {user?.firstName} {user?.lastName}
                {user?.role === 'admin' && ' (Admin)'}
              </Button>
              <Menu 
                anchorEl={userMenuAnchor} 
                open={Boolean(userMenuAnchor)} 
                onClose={handleUserMenuClose} 
                className="user-menu"
              >
                <MenuItem onClick={handleProfileClick}>
                  <AccountCircleIcon sx={{ mr: 1 }} />
                  Профиль
                </MenuItem>
                {user?.role === 'admin' && (
                  <MenuItem onClick={handleAdminClick}>
                    <AdminPanelSettingsIcon sx={{ mr: 1 }} />
                    Админпанель
                  </MenuItem>
                )}
                <MenuItem onClick={handleLogout}>
                  <ExitToAppIcon sx={{ mr: 1 }} />
                  Выйти
                </MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <IconButton 
                color="inherit" 
                onClick={handleMobileMenuOpen} 
                className="mobile-menu-button"
              >
                <MoreVertIcon />
              </IconButton>
              <Menu 
                anchorEl={mobileMenuAnchor} 
                open={Boolean(mobileMenuAnchor)} 
                onClose={handleMobileMenuClose} 
                className="mobile-menu"
              >
                {menuItems.map((item) => (
                  <MenuItem 
                    key={item.path} 
                    onClick={() => handleMenuClick(item.path)}
                    className={location.pathname === item.path ? 'mobile-menu-item active' : 'mobile-menu-item'}
                  >
                    {item.text}
                  </MenuItem>
                ))}
                <MenuItem onClick={handleProfileClick}>Профиль</MenuItem>
                {user?.role === 'admin' && (
                  <MenuItem onClick={handleAdminClick}>Админпанель</MenuItem>
                )}
                <MenuItem onClick={handleLogout}>Выйти</MenuItem>
              </Menu>
            </>
          )}
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Header;