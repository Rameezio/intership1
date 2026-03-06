import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import DarkNavbar from './components/DarkNavbar';
import Sidebar from './components/Sidebar';
import AIChatWidget from './components/AIChatWidget';
import DarkPageTransition from './components/DarkPageTransition';
import DarkLandingPage from './components/DarkLandingPage';


// Pages
import DarkLogin from './pages/DarkLogin';
import DarkRegister from './pages/DarkRegister';
import DarkAdminLogin from './pages/DarkAdminLogin';
import DarkCourses from './pages/DarkCourses';
import DarkCourseDetails from './pages/DarkCourseDetails';
import DarkStudentDashboard from './pages/DarkStudentDashboard';
import DarkAdminDashboard from './pages/DarkAdminDashboard';
import DarkAbout from './pages/DarkAbout';
import DarkContact from './pages/DarkContact';
import DarkNotFound from './pages/DarkNotFound';

// Dark Mode Home Page Component with Cinematic Animations
const Home = () => {
  return <DarkLandingPage />;
};

function AppContent() {
  const [user, setUser] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsInitialized(true);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    // Keep sidebar closed initially after login
    setIsSidebarOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  // Routes that don't need navbar
  const authRoutes = ['/login', '/register', '/admin/login'];
  const showNavbar = !authRoutes.includes(location.pathname);

  // Routes that need sidebar
  const dashboardRoutes = ['/dashboard', '/admin/dashboard'];
  const showSidebar = dashboardRoutes.some(route => location.pathname.startsWith(route));

  // Use dark navbar for home page, regular navbar for other pages
  const isHomePage = location.pathname === '/';

  return (
    <div className="min-h-screen bg-gray-950">
      {showNavbar && (
        isHomePage ? (
          <DarkNavbar user={user} onLogout={handleLogout} />
        ) : (
          <DarkNavbar user={user} onLogout={handleLogout} />
        )
      )}

      <div className="flex">
        {showSidebar && isInitialized && (
          <Sidebar
            user={user}
            onLogout={handleLogout}
            isOpen={isSidebarOpen}
            onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          />
        )}

        <main className={`flex-1 ${showNavbar ? 'pt-20' : ''}`}>
          <AnimatePresence mode="wait">
            <Routes location={location}>
              <Route path="/" element={<DarkPageTransition location={location}><Home /></DarkPageTransition>} />
              <Route path="/login" element={<DarkPageTransition location={location}><DarkLogin onLogin={handleLogin} /></DarkPageTransition>} />
              <Route path="/register" element={<DarkPageTransition location={location}><DarkRegister onLogin={handleLogin} /></DarkPageTransition>} />
              <Route path="/admin/login" element={<DarkPageTransition location={location}><DarkAdminLogin onLogin={handleLogin} /></DarkPageTransition>} />
              <Route path="/courses" element={<DarkPageTransition location={location}><DarkCourses /></DarkPageTransition>} />
              <Route path="/course/:id" element={<DarkPageTransition location={location}><DarkCourseDetails /></DarkPageTransition>} />
              <Route path="/dashboard" element={<DarkPageTransition location={location}><DarkStudentDashboard user={user} onSidebarToggle={() => setIsSidebarOpen(!isSidebarOpen)} /></DarkPageTransition>} />
              <Route path="/admin/dashboard" element={<DarkPageTransition location={location}><DarkAdminDashboard user={user} onSidebarToggle={() => setIsSidebarOpen(!isSidebarOpen)} /></DarkPageTransition>} />
              <Route path="/about" element={<DarkPageTransition location={location}><DarkAbout /></DarkPageTransition>} />
              <Route path="/contact" element={<DarkPageTransition location={location}><DarkContact /></DarkPageTransition>} />
              <Route path="*" element={<DarkPageTransition location={location}><DarkNotFound /></DarkPageTransition>} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>

      {/* AI Chat Widget - Show on all pages except auth pages */}
      {!authRoutes.includes(location.pathname) && <AIChatWidget />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
