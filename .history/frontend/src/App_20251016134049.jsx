import React, { useState } from 'react';
import SignInPage from './components/SignInPAge';
import ForgotPasswordPage from './components/ForgetPassword'; 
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

      {renderView()}
    </div>
  );
}

export default App;
