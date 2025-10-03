import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Theme = 'purple' | 'gray' | 'green' | 'red' | 'blue' | 'orange';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  getThemeColors: () => {
    primary: string;
    primaryLight: string;
    primaryDark: string;
    gradient: string;
    border: string;
    borderHover: string;
    glow: string;
  };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const themeColors = {
  purple: {
    primary: '#F97316',
    primaryLight: '#FB923C',
    primaryDark: '#C2410C',
    gradient: 'from-orange-400 via-orange-500 to-orange-700',
    border: 'border-orange-500/30',
    borderHover: 'border-orange-500/80',
    glow: 'shadow-orange-500/20',
  },
  orange: {
    primary: '#A855F7',
    primaryLight: '#C084FC',
    primaryDark: '#7E22CE',
    gradient: 'from-purple-400 via-purple-500 to-purple-700',
    border: 'border-purple-500/30',
    borderHover: 'border-purple-500/80',
    glow: 'shadow-purple-500/20',
  },
  gray: {
    primary: '#6B7280',
    primaryLight: '#9CA3AF',
    primaryDark: '#374151',
    gradient: 'from-gray-400 via-gray-500 to-gray-700',
    border: 'border-gray-500/30',
    borderHover: 'border-gray-500/80',
    glow: 'shadow-gray-500/20',
  },
  green: {
    primary: '#10B981',
    primaryLight: '#34D399',
    primaryDark: '#047857',
    gradient: 'from-green-400 via-green-500 to-green-700',
    border: 'border-green-500/30',
    borderHover: 'border-green-500/80',
    glow: 'shadow-green-500/20',
  },
  red: {
    primary: '#EF4444',
    primaryLight: '#F87171',
    primaryDark: '#B91C1C',
    gradient: 'from-red-400 via-red-500 to-red-700',
    border: 'border-red-500/30',
    borderHover: 'border-red-500/80',
    glow: 'shadow-red-500/20',
  },
  blue: {
    primary: '#3B82F6',
    primaryLight: '#60A5FA',
    primaryDark: '#1D4ED8',
    gradient: 'from-blue-400 via-blue-500 to-blue-700',
    border: 'border-blue-500/30',
    borderHover: 'border-blue-500/80',
    glow: 'shadow-blue-500/20',
  },
};

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('ronix-theme');
    if (savedTheme) {
      return savedTheme as Theme;
    }
    return 'purple';
  });

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem('ronix-theme', newTheme);
    
    updateScrollbarColors(themeColors[newTheme]);
  };

  const updateScrollbarColors = (colors: typeof themeColors.purple) => {
    const style = document.createElement('style');
    style.textContent = `
      :root {
        --scrollbar-thumb-color: ${colors.primary}80;
        --scrollbar-thumb-gradient: linear-gradient(135deg, ${colors.primary}60, ${colors.primaryLight}40);
        --scrollbar-thumb-border: ${colors.primary}30;
        --scrollbar-thumb-hover-gradient: linear-gradient(135deg, ${colors.primary}80, ${colors.primaryLight}60);
        --scrollbar-thumb-glow: ${colors.primary}40;
        --global-scrollbar-thumb: ${colors.primary}30;
        --global-scrollbar-thumb-hover: ${colors.primary}50;
      }
      ::-webkit-scrollbar-thumb {
        background: ${colors.primary}50 !important;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: ${colors.primary}80 !important;
      }
      ::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.1) !important;
      }
    `;
    
    const existingStyle = document.getElementById('scrollbar-theme');
    if (existingStyle) {
      existingStyle.remove();
    }
    
    style.id = 'scrollbar-theme';
    document.head.appendChild(style);
  };

  useEffect(() => {
    updateScrollbarColors(themeColors[theme]);
  }, [theme]);

  const getThemeColors = () => themeColors[theme];

  return (
    <ThemeContext.Provider value={{ theme, setTheme, getThemeColors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
