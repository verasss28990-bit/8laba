import React from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, ListItemButton, Divider, Typography, Box, IconButton,} from '@mui/material';
import ScienceIcon from '@mui/icons-material/Science';
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import './SideMenu.css';
const SideMenu = () => {
  const { sideMenuOpen, setSideMenuOpen } = useTheme();
  const navigate = useNavigate();
  const labWorks = [
    { id: 1, title: 'Лабораторная работа 1 - Основы React' },
    { id: 2, title: 'Лабораторная работа 2 - Компоненты и Props' },
    { id: 3, title: 'Лабораторная работа 3 - Состояние и события' },
    { id: 4, title: 'Лабораторная работа 4 - React Router' },
    { id: 5, title: 'Лабораторная работа 5 - Material-UI' },
    { id: 6, title: 'Лабораторная работа 6 - Контекст и Hooks' },
  ];
  const handleClose = () => {setSideMenuOpen(false);};
  const handleLabClick = (labId) => {navigate(`/lab/${labId}`); handleClose();};
  return (
    <Drawer anchor="left" open={sideMenuOpen} onClose={handleClose} className="side-menu">
      <Box className="side-menu-header">
        <Typography variant="h6" className="side-menu-title">Лабораторные работы</Typography>
        <IconButton onClick={handleClose} className="close-button">
          <CloseIcon />
        </IconButton>
      </Box>
      <Divider />
      <List className="side-menu-list">
        {labWorks.map((lab) => (
          <ListItem key={lab.id} disablePadding>
            <ListItemButton onClick={() => handleLabClick(lab.id)} className="menu-item-button">
              <ListItemIcon>
                <ScienceIcon className="lab-icon" />
              </ListItemIcon>
              <ListItemText primary={lab.title} className="menu-item-text" />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};
export default SideMenu;