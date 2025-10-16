import React, { useState } from 'react';
import SignInPage from './pages/SignInPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage'; 
import '../src/index.css'; 

function App() {
  const [view, setView] = useState('signin'); 

  const handleNavigation = (targetView) => {
    setView(targetView);
  };

  const renderView = () => {
    switch (view) {
      case 'signin':
        return <SignInPage onNavigate={handleNavigation} />;
      case 'forgot':
       
        return <ForgotPasswordPage onNavigate={handleNavigation} />;
      default:
        return <SignInPage onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="App">
     
    </div>
  );
}

export default App;
