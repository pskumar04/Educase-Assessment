import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import './Account.css';

const Account = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    return (
      <div className="account-container">
        <p>No user data found. Please sign up first.</p>
        <button onClick={() => navigate('/signup')} className="back-btn">
          Go to Sign Up
        </button>
      </div>
    );
  }

  return (
    <motion.div 
      className="account-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="account-header">
        <h1 className="account-title">Account Settings</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>

      <motion.div 
        className="profile-card"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="profile-avatar">
          {user.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
        </div>
        
        <div className="profile-info">
          <h2 className="profile-name">{user.fullName || 'Marry Doe'}</h2>
          <p className="profile-email">{user.email || 'marry@example.com'}</p>
          <p className="profile-phone">{user.phone || 'Phone not provided'}</p>
          <p className="profile-company">Company: {user.company || 'Not specified'}</p>
          <p className="profile-agency">Agency: {user.isAgency || 'No'}</p>
        </div>
      </motion.div>

      <motion.div 
        className="profile-bio"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="bio-text">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy 
          Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </motion.div>

      <motion.div 
        className="account-actions"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <button onClick={() => navigate('/')} className="home-btn">
          Back to Home
        </button>
      </motion.div>
    </motion.div>
  );
};

export default Account;