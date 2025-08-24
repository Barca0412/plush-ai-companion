import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isPressed, setIsPressed] = useState(false);

  const handleClick = () => {
    setIsPressed(true);
    toggleTheme();
    setTimeout(() => setIsPressed(false), 150);
  };

  return (
    <button
      onClick={handleClick}
      className={`
        group relative inline-flex h-9 w-9 items-center justify-center
        rounded-md border border-gray-700 bg-gray-800 text-gray-100
        shadow-sm transition-all duration-200 ease-in-out
        hover:bg-gray-700
        focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-purple-500
        disabled:pointer-events-none disabled:opacity-50
        
        ${isPressed ? 'scale-95' : 'scale-100'}
      `}
      aria-label={theme === 'light' ? '切换到深色模式' : '切换到浅色模式'}
      title={theme === 'light' ? '切换到深色模式' : '切换到浅色模式'}
    >
      <div className="relative h-4 w-4 overflow-hidden">
        {/* 太阳图标 (浅色模式显示) */}
        <svg
          className={`
            absolute inset-0 h-4 w-4 transition-all duration-500 ease-in-out
            ${theme === 'light' 
              ? 'rotate-0 scale-100 opacity-100' 
              : 'rotate-180 scale-0 opacity-0'
            }
          `}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
        
        {/* 月亮图标 (深色模式显示) */}
        <svg
          className={`
            absolute inset-0 h-4 w-4 transition-all duration-500 ease-in-out
            ${theme === 'dark' 
              ? 'rotate-0 scale-100 opacity-100' 
              : '-rotate-180 scale-0 opacity-0'
            }
          `}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      </div>
      
      {/* Hover效果背景 */}
      <div className="
        absolute inset-0 rounded-md opacity-0 transition-opacity duration-200
        bg-gradient-to-br from-purple-950/50 to-pink-950/50
        group-hover:opacity-100
      " />
      
      {/* 点击涟漪效果 */}
      {isPressed && (
        <div className="
          absolute inset-0 rounded-md
          bg-gradient-to-br from-purple-800/50 to-pink-800/50
          animate-ping
        " />
      )}
    </button>
  );
};

export default ThemeToggle;