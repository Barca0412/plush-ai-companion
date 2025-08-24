import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  isTransitioning: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    // 从localStorage获取保存的主题，默认为深色主题
    const savedTheme = localStorage.getItem('ai-companion-theme') as Theme;
    return savedTheme || 'dark';
  });
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    // 保存主题到localStorage
    localStorage.setItem('ai-companion-theme', theme);
    
    // 更新HTML根元素的class
    const root = document.documentElement;
    
    // 添加过渡动画类
    root.style.setProperty('--theme-transition-duration', '300ms');
    root.style.setProperty('--theme-transition-timing', 'cubic-bezier(0.4, 0, 0.2, 1)');
    
    // 移除旧主题类并添加新主题类
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    
    // 为body添加过渡样式
    document.body.style.transition = 'background-color var(--theme-transition-duration) var(--theme-transition-timing), color var(--theme-transition-duration) var(--theme-transition-timing)';
  }, [theme]);

  const toggleTheme = () => {
    setIsTransitioning(true);
    
    // 添加页面级过渡效果
    document.documentElement.style.setProperty('view-transition-name', 'theme-transition');
    
    // 使用现代浏览器的View Transition API（如果支持）
    if ('startViewTransition' in document) {
      (document as any).startViewTransition(() => {
        setThemeState(prev => prev === 'light' ? 'dark' : 'light');
      });
    } else {
      // 降级方案：使用传统动画
      setThemeState(prev => prev === 'light' ? 'dark' : 'light');
    }
    
    // 重置过渡状态
    setTimeout(() => {
      setIsTransitioning(false);
      document.documentElement.style.removeProperty('view-transition-name');
    }, 300);
  };

  const setTheme = (newTheme: Theme) => {
    setIsTransitioning(true);
    setThemeState(newTheme);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const value = {
    theme,
    toggleTheme,
    setTheme,
    isTransitioning
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};