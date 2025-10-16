import React, { useState } from 'react';
import axios from 'axios';


const SignInPage = ({ onNavigate }) => { 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const API_URL = 'http://localhost:5000/api/auth/signin';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Signing in...');
    setIsSuccess(false);

    try {
     
      const response = await axios.post(API_URL, { email, password });

      // Successful response logic
      setMessage(response.data.message || 'Sign-in Successful!');
      setIsSuccess(true);
      console.log('User Data:', response.data.user);
      
    } catch (error) {
      // Error handling (e.g., 401 Invalid credentials)
      const errorMsg = error.response?.data?.message || 'Network or Server Error. Check if backend is running.';
      setMessage(errorMsg);
      setIsSuccess(false);
      console.error('Sign-in Error:', error);
    }
  };

  return (
    <div className="flex-center">
      <div className="signin-container">
        <h2 className="signin-header">Welcome Back</h2>

        <form className="signin-form" onSubmit={handleSubmit}>
          {/* Email Input */}
          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              required
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password Input */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              required
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          {/* Forgot Password Link */}
          <div className="forgot-password-group">
            <a 
              href="#" 
              className="forgot-password-link" 
              onClick={(e) => { e.preventDefault(); onNavigate('forgot'); }} // Calls navigation function
            >
              Forgot Password?
            </a>
          </div>

          <button type="submit" className="submit-button">Sign In</button>
        </form>
 
        {message && (
          <p className={`message ${isSuccess ? 'success' : 'error'}`}>{message}</p>
        )}
      </div>
    </div>
  );
};

export default SignInPage;
