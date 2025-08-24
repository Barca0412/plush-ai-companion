import React from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import ThemeToggle from './ThemeToggle';

const TopNavigation: React.FC = () => {
  const location = useLocation();
  const { t } = useLanguage();

  // 根据路由获取页面标题
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/console':
        return t('nav.console');
      case '/community':
        return t('nav.community');
      case '/workshop':
        return t('nav.workshop');
      case '/memories':
        return t('nav.memories');
      case '/friends':
        return t('nav.friends');
      case '/shop':
        return t('nav.shop');
      case '/personal':
        return t('nav.personal');
      default:
        return t('nav.console');
    }
  };

  return (
    <header className="
      sticky top-0 z-50 w-full
      bg-gray-900/80 backdrop-blur-md border-b border-gray-700/50
    ">
      <div className="flex h-14 items-center justify-between px-4">
        {/* 左侧：页面标题 */}
        <div className="flex items-center space-x-3">
          {/* Logo/图标 */}
          <div className="
            flex h-8 w-8 items-center justify-center
            rounded-lg bg-gradient-to-br from-blue-500 to-purple-600
            shadow-sm
          ">
            <svg
              className="h-5 w-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          
          {/* 页面标题 */}
          <h1 className="
            text-lg font-semibold text-white
          ">
            {getPageTitle()}
          </h1>
        </div>

        {/* 右侧：主题切换按钮 */}
        <div className="flex items-center space-x-2">
          {/* 通知按钮 */}
          <button className="
            relative inline-flex h-9 w-9 items-center justify-center
            rounded-lg border border-gray-700 bg-gray-800 text-gray-400
            shadow-sm transition-all duration-200 ease-in-out
            hover:bg-gray-700 hover:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2
            active:scale-95
          ">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M15 17h5l-5-5V9a6 6 0 10-12 0v3l-5 5h5m7 0v1a3 3 0 01-6 0v-1m6 0H9" />
            </svg>
            {/* 通知小红点 */}
            <div className="
              absolute -top-1 -right-1 h-3 w-3
              rounded-full bg-red-500 border-2 border-gray-900
            " />
          </button>
          
          {/* 主题切换按钮 */}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default TopNavigation;