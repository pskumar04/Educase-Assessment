import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Welcome.css';

const Welcome = () => {
  const navigate = useNavigate();

  const numbers = [6, 7, 1, 2, 3, 4, 5];

  return (
    <motion.div 
      className="welcome-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="numbers-grid">
        {numbers.map((num, index) => (
          <motion.span 
            key={index} 
            className="number"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            {num}
          </motion.span>
        ))}
      </div>

      <motion.h1 
        className="welcome-title"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Welcome to PopX
      </motion.h1>

      <motion.p 
        className="welcome-text"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </motion.p>

      <motion.button
        className="create-account-btn"
        onClick={() => navigate('/signup')}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Create Account
      </motion.button>

      <motion.button
        className="login-btn"
        onClick={() => navigate('/signin')}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        Already Registered? Login
      </motion.button>
    </motion.div>
  );
};

export default Welcome;