import React, { useState } from 'react';
import axios from 'axios';

// Component receives a prop to handle navigation back to sign-in
const ForgotPasswordPage = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const FORGOT_PASSWORD_URL = 'http://localhost:5000/api/auth/forgotpassword';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Sending password reset request...');
    setIsSuccess(false);

    try {
      // Sends the email to the backend endpoint
      const response = await axios.post(FORGOT_PASSWORD_URL, { email });

      // Update the message with the secure, non-committal response from the backend
      setMessage(response.data.message);
      setIsSuccess(true);
      
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Network or Server Error during reset request.';
      setMessage(errorMsg);
      setIsSuccess(false);
      console.error('Forgot Password Error:', error);
    }
  };

  return (
    <div className="flex-center">
      <div className="signin-container">
        <h2 className="signin-header">Password Recovery</h2>
        <p className="forgot-password-intro">
          Enter the email address associated with your account and we'll send you a reset link.
        </p>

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

          <button type="submit" className="submit-button">Send Reset Link</button>
        </form>

        {/* Message Display */}
        {message && (
          <p className={`message ${isSuccess ? 'success' : 'error'}`}>{message}</p>
        )}
        
        {/* Back Link */}
        <div className="back-to-login-group">
          <a 
            href="#" 
            className="forgot-password-link" 
            onClick={(e) => { e.preventDefault(); onNavigate('signin'); }}
          >
            ← Back to Sign In
          </a>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
