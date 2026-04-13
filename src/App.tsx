import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar, Footer } from './components/Layout';
import { Hero } from './components/Hero';
import { Profile } from './components/Profile';
import { MusicSection } from './components/MusicSection';
import { VideoSection } from './components/VideoSection';
import { EventsSection, UpcomingProjects } from './components/EventsSection';
import { ContactSection, FanEngagement } from './components/ContactSection';
import { BookingPage } from './components/BookingPage';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { AudioProvider } from './AudioContext';
import { DataProvider } from './DataContext';
import { AuthProvider, useAuth } from './AuthContext';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/bluekiyz@go" replace />;
  return <>{children}</>;
};

const LoadingScreen = () => (
  <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8 }}
    className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center"
  >
    <motion.div
      animate={{ 
        scale: [1, 1.2, 1],
        rotate: [0, 180, 360]
      }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      className="w-20 h-20 border-4 border-brand-blue border-t-transparent rounded-full mb-8"
    />
    <h2 className="text-2xl font-display font-black tracking-widest text-white animate-pulse">
      BLUE KIYZ
    </h2>
  </motion.div>
);

const HomePage = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.5 }}
  >
    <Hero />
    <Profile />
    <MusicSection />
    <VideoSection />
    <EventsSection />
    <UpcomingProjects />
    <FanEngagement />
    <ContactSection />
  </motion.div>
);

const MainLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-grow">
      {children}
    </main>
    <Footer />
  </div>
);

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <DataProvider>
      <AuthProvider>
        <AudioProvider>
          <Router>
            <ScrollToTop />
            <AnimatePresence mode="wait">
              {loading ? (
                <LoadingScreen key="loading" />
              ) : (
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
                  <Route path="/bluekiyz_go" element={<MainLayout><BookingPage /></MainLayout>} />
                  
                  {/* Admin Routes */}
                  <Route path="/bluekiyz@go" element={<AdminLogin />} />
                  <Route 
                    path="/admin/dashboard" 
                    element={
                      <ProtectedRoute>
                        <AdminDashboard />
                      </ProtectedRoute>
                    } 
                  />
                  
                  {/* Fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              )}
            </AnimatePresence>
          </Router>
        </AudioProvider>
      </AuthProvider>
    </DataProvider>
  );
}
