import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Welcome from './pages/Welcome/Welcome';
import Signup from './pages/Signup/Signup';
import Signin from './pages/Signin/Signin';
import Account from './pages/Account/Account';
import './App.css';

// Wrapper component to handle dynamic theme classes
const AppContent = () => {
  const location = useLocation();
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Set theme based on current page
    const path = location.pathname;
    if (path === '/account') {
      setTheme('light');
    } else {
      setTheme('light');
    }
  }, [location]);

  return (
    <Layout theme={theme}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Welcome />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
          <Route 
            path="/account" 
            element={
              <ProtectedRoute>
                <Account />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </AnimatePresence>
    </Layout>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;