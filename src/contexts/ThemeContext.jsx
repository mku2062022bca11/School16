import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('blue');

  const themes = {
    blue: {
      primary: '#3B82F6',
      primaryHover: '#2563EB',
      primaryLight: '#DBEAFE',
      gradient: 'from-blue-600 to-blue-700'
    },
    green: {
      primary: '#10B981',
      primaryHover: '#059669',
      primaryLight: '#D1FAE5',
      gradient: 'from-green-600 to-green-700'
    },
    orange: {
      primary: '#F59E0B',
      primaryHover: '#D97706',
      primaryLight: '#FEF3C7',
      gradient: 'from-orange-600 to-orange-700'
    },
    red: {
      primary: '#EF4444',
      primaryHover: '#DC2626',
      primaryLight: '#FEE2E2',
      gradient: 'from-red-600 to-red-700'
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    const currentTheme = themes[theme];
    
    root.style.setProperty('--color-primary', currentTheme.primary);
    root.style.setProperty('--color-primary-hover', currentTheme.primaryHover);
    root.style.setProperty('--color-primary-light', currentTheme.primaryLight);
  }, [theme, themes]);

  const changeTheme = (newTheme) => {
    setTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, themes, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};