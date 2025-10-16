import React, { useState } from 'react';
import SignInPage from './components/SignInPAge';
import ForgotPasswordPage from './components/ForgetPassword'; 
import '../src/index.css'; 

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
      {/* FIX: Call renderView() here to display the current page */}
      {renderView()}
    </div>
  );
}

export default App;
