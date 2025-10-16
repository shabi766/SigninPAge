import SignInPage from "./components/SignInPAge"
import '../src/index.css'; 
import ForgotPasswordPage from "./components/ForgetPassword";

function App() {
 
  return (
    <div className="App">
      <SignInPage />
      <ForgotPasswordPage/>
    </div>
  );
}

export default App;
