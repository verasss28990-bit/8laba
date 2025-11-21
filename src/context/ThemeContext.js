import React, { createContext, useState } from 'react';
export const ThemeContext = createContext();
export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [sideMenuOpen, setSideMenuOpen] = useState(false);
  const toggleTheme = () => {
    setDarkMode(prevMode => !prevMode);
  };
  const value = {
    darkMode,
    toggleTheme,
    setDarkMode,
    sideMenuOpen,
    setSideMenuOpen
  };
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};