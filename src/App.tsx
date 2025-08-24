import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider, useTheme } from './contexts/ThemeContext'
import { LanguageProvider } from './contexts/LanguageContext'
import AICompanionConsole from './components/AICompanionConsole'
import CommunityPage from './pages/CommunityPage'
import WorkshopPage from './pages/WorkshopPage'
import MemoriesPage from './pages/MemoriesPage'
import FriendsPage from './pages/FriendsPage'
import ShopPage from './pages/ShopPage'
import PersonalPage from './pages/PersonalPage'
import BottomNavigation from './components/BottomNavigation'
import TopNavigation from './components/TopNavigation'

const AppContent = () => {
  const { isTransitioning } = useTheme();

  return (
    <Router>
      <div className={`
        min-h-screen transition-all duration-300 ease-in-out
        bg-gray-50 dark:bg-gray-900
        ${isTransitioning ? 'animate-pulse' : ''}
      `}>
        {/* 主题切换遮罩层 */}
        {isTransitioning && (
          <div className="
            fixed inset-0 z-[9999] pointer-events-none
            bg-gradient-to-br from-blue-50/20 to-purple-50/20
            dark:from-blue-950/20 dark:to-purple-950/20
            animate-fade-in-out
          " />
        )}
        
        <TopNavigation />
        <main className="pb-16 transition-all duration-300 ease-in-out">
          <Routes>
            <Route path="/" element={<Navigate to="/console" replace />} />
            <Route path="/console" element={<AICompanionConsole />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/workshop" element={<WorkshopPage />} />
            <Route path="/memories" element={<MemoriesPage />} />
            <Route path="/friends" element={<FriendsPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/personal" element={<PersonalPage />} />
          </Routes>
        </main>
        <BottomNavigation />
      </div>
    </Router>
  );
};

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
