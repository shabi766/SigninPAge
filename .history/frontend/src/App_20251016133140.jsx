import React, { useState } from 'react';
import SignInPage from './pages/SignInPage'; // Using established correct path
import ForgotPasswordPage from './pages/ForgotPasswordPage'; // Using established correct path
import '../src/index.css'; // Added based on your request

function App() {
  // State to control which view is currently displayed ('signin' or 'forgot')
  const [view, setView] = useState('signin'); 

  // Function to change the current view state
  const handleNavigation = (targetView) => {
    setView(targetView);
  };

  // Renders the correct component based on the current view state
  const renderView = () => {
    switch (view) {
      case 'signin':
        // Pass handleNavigation as the onNavigate prop
        return <SignInPage onNavigate={handleNavigation} />;
      case 'forgot':
        // Pass handleNavigation as the onNavigate prop
        return <ForgotPasswordPage onNavigate={handleNavigation} />;
      default:
        return <SignInPage onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="App">
      {/* This renders only one component at a time, based on the 'view' state */}
      {renderView()}
    </div>
  );
}

export default App;
