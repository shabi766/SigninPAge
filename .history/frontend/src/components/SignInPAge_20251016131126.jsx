import React, { useState } from 'react';// frontend/src/components/SignInPage.jsx

import axios from 'axios';import React, { useState } from 'react';

import axios from 'axios';

const SignInPage = () => {// Import the custom CSS file if you create a separate one, otherwise index.css is fine.

  const [email, setEmail] = useState('');// import './SignInPage.css'; 

  const [password, setPassword] = useState('');

  const [message, setMessage] = useState('');const SignInPage = () => {

  const [isSuccess, setIsSuccess] = useState(false);  const [email, setEmail] = useState('');

    const [password, setPassword] = useState('');

  const API_URL = 'http://localhost:5000/api/auth/signin';   const [message, setMessage] = useState('');

  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {  

    e.preventDefault();  const API_URL = 'http://localhost:5000/api/auth/signin'; 

    setMessage('Signing in...');

    setIsSuccess(false);  const handleSubmit = async (e) => {

    e.preventDefault();

    try {    setMessage('Signing in...');

      const response = await axios.post(API_URL, { email, password });    setIsSuccess(false);

      

      setMessage(response.data.message || 'Sign-in Successful!');    try {

      setIsSuccess(true);      const response = await axios.post(API_URL, { email, password });

      console.log('User Data:', response.data.user);      

      setMessage(response.data.message || 'Sign-in Successful!');

    } catch (error) {      setIsSuccess(true);

      const errorMsg = error.response?.data?.message || 'Network or Server Error. Check if backend is running.';      console.log('User Data:', response.data.user);

      setMessage(errorMsg);

      setIsSuccess(false);    } catch (error) {

      console.error('Sign-in Error:', error);      const errorMsg = error.response?.data?.message || 'Network or Server Error. Check if backend is running.';

    }      setMessage(errorMsg);

  };      setIsSuccess(false);

      console.error('Sign-in Error:', error);

  return (    }

    <div className="flex-center"> {/* Custom CSS class for centering */}  };

      <div className="signin-container"> {/* Custom CSS container */}

        <h2 className="signin-header">  return (

          Sign In    <div className="flex-center"> {/* Custom CSS class for centering */}

        </h2>      <div className="signin-container"> {/* Custom CSS container */}

                <h2 className="signin-header">

        <form className="signin-form" onSubmit={handleSubmit}>          Sign In

          {/* Email Input */}        </h2>

          <div className="form-group">        

            <label htmlFor="email">Email address</label>        <form className="signin-form" onSubmit={handleSubmit}>

            <input          {/* Email Input */}

              id="email"          <div className="form-group">

              type="email"            <label htmlFor="email">Email address</label>

              required            <input

              className="form-input"              id="email"

              value={email}              type="email"

              onChange={(e) => setEmail(e.target.value)}              required

            />              className="form-input"

          </div>              value={email}

              onChange={(e) => setEmail(e.target.value)}

          {/* Password Input */}            />

          <div className="form-group">          </div>

            <label htmlFor="password">Password</label>

            <input          {/* Password Input */}

              id="password"          <div className="form-group">

              type="password"            <label htmlFor="password">Password</label>

              required            <input

              className="form-input"              id="password"

              value={password}              type="password"

              onChange={(e) => setPassword(e.target.value)}              required

            />              className="form-input"

          </div>              value={password}

                        onChange={(e) => setPassword(e.target.value)}

          {/* Sign In Button */}            />

          <button          </div>

            type="submit"          

            className="submit-button"          {/* Sign In Button */}

          >          <button

            Sign In            type="submit"

          </button>            className="submit-button"

        </form>          >

            Sign In

        {/* Message Display */}          </button>

        {message && (        </form>

          <p className={`message ${isSuccess ? 'success' : 'error'}`}>

            {message}        {/* Message Display */}

          </p>        {message && (

        )}          <p className={`message ${isSuccess ? 'success' : 'error'}`}>

      </div>            {message}

    </div>          </p>

  );        )}

};      </div>

    </div>

export default SignInPage;  );

};

export default SignInPage;
// frontend/src/pages/SignInPage.jsx
import React, { useState } from 'react';
import axios from 'axios';
// Import the custom CSS file if you create a separate one, otherwise index.css is fine.
// import './SignInPage.css'; 

const SignInPage = () => {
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
      
      setMessage(response.data.message || 'Sign-in Successful!');
      setIsSuccess(true);
      console.log('User Data:', response.data.user);

    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Network or Server Error. Check if backend is running.';
      setMessage(errorMsg);
      setIsSuccess(false);
      console.error('Sign-in Error:', error);
    }
  };

  return (
    <div className="flex-center"> {/* Custom CSS class for centering */}
      <div className="signin-container"> {/* Custom CSS container */}
        <h2 className="signin-header">
          Sign In
        </h2>
        
        <form className="signin-form" onSubmit={handleSubmit}>
          {/* Email Input */}
          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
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
              required
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          {/* Sign In Button */}
          <button
            type="submit"
            className="submit-button"
          >
            Sign In
          </button>
        </form>

        {/* Message Display */}
        {message && (
          <p className={`message ${isSuccess ? 'success' : 'error'}`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default SignInPage;