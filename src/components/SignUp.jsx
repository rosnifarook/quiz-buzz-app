import React, { useState } from 'react';
import './Signup.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateUsername = (username) => {
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(username);
  };

  const validatePassword = (password) => {
    return password.length >= 8;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleInputBlur = (e) => {
    const { name, value } = e.target;
    const trimmedValue = value.trim();
    
    if (name === 'username' && trimmedValue && !validateUsername(trimmedValue)) {
      setErrors(prev => ({
        ...prev,
        username: 'Username must be 3-20 characters (letters, numbers, underscore only)'
      }));
    } else if (name === 'email' && trimmedValue && !validateEmail(trimmedValue)) {
      setErrors(prev => ({
        ...prev,
        email: 'Please enter a valid email address'
      }));
    } else if (name === 'password' && trimmedValue && !validatePassword(trimmedValue)) {
      setErrors(prev => ({
        ...prev,
        password: 'Password must be at least 8 characters'
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = {};
    const { username, email, password } = formData;
    const trimmedUsername = username.trim();
    const trimmedEmail = email.trim();

    // Username validation
    if (!trimmedUsername) {
      newErrors.username = 'Username is required';
    } else if (!validateUsername(trimmedUsername)) {
      newErrors.username = 'Username must be 3-20 characters (letters, numbers, underscore only)';
    }

    // Email validation
    if (!trimmedEmail) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(trimmedEmail)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(password)) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log('Signup:', { username: trimmedUsername, email: trimmedEmail, password });
      alert('Account created successfully!');
    }
  };

  const getInputClassName = (fieldName) => {
    if (errors[fieldName]) return 'error';
    if (formData[fieldName] && !errors[fieldName]) return 'success';
    return '';
  };

  return (
    <div className="signup-page">
      <div className="auth-container">
        <div className="auth-header">
          <div className="logo">QB</div>
          <h1>Quiz Buzz</h1>
        </div>
        
        <form onSubmit={handleSubmit} className="signup-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              className={getInputClassName('username')}
              required
              minLength={3}
              maxLength={20}
            />
            {errors.username && <div className="error-message">{errors.username}</div>}
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              className={getInputClassName('email')}
              required
            />
            {errors.email && <div className="error-message">{errors.email}</div>}
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              className={getInputClassName('password')}
              required
              minLength={8}
            />
            {errors.password && <div className="error-message">{errors.password}</div>}
          </div>
          
          <button type="submit" className="auth-button">Create Account</button>
        </form>
        
        <div className="auth-switch">
          <p>Already have an account? <button type="button" onClick={() => window.location.href = '/login'}>Sign in here</button></p>
        </div>
      </div>
    </div>
  );
};

export default Signup;