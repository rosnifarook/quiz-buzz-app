import React, { useState } from 'react';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 6;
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
    
    if (name === 'email' && trimmedValue && !validateEmail(trimmedValue)) {
      setErrors(prev => ({
        ...prev,
        email: 'Please enter a valid email address'
      }));
    } else if (name === 'password' && trimmedValue && !validatePassword(trimmedValue)) {
      setErrors(prev => ({
        ...prev,
        password: 'Password must be at least 6 characters'
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = {};
    const { email, password } = formData;
    const trimmedEmail = email.trim();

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
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log('Login:', { email: trimmedEmail, password });
      alert('Login successful! Ready for integration.');
    }
  };

  const handleAsgardeoLogin = () => {
    console.log('Asgardeo login initiated');
    alert('Redirecting to Asgardeo authentication...');
    // Here you would integrate with Asgardeo SDK
    // Example: asgardeoAuth.signIn()
  };

  const getInputClassName = (fieldName) => {
    if (errors[fieldName]) return 'error';
    if (formData[fieldName] && !errors[fieldName]) return 'success';
    return '';
  };

  return (
    <div className="login-page">
      <div className="auth-container">
        <div className="auth-header">
          <div className="logo">QB</div>
          <h1>Quiz Buzz</h1>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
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
              minLength={6}
            />
            {errors.password && <div className="error-message">{errors.password}</div>}
          </div>
          
          <button type="submit" className="auth-button">Login</button>
        </form>
        
        <div className="divider">
          <span>or</span>
        </div>

        <button 
          type="button" 
          className="asgardeo-button"
          onClick={handleAsgardeoLogin}
        >
          Login with Asgardeo
        </button>
        
        <div className="auth-switch">
          <p>Don't have an account? <button type="button" onClick={() => window.location.href = '/signup'}>Sign up here</button></p>
        </div>
      </div>
    </div>
  );
};

export default Login;