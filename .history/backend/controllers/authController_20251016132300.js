const userModel = require('../models/userModel');
const bcrypt = require('bcrypt');

const signIn = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  try {
    const user = await userModel.findUserByEmail(email);

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    res.status(200).json({ message: 'Sign-in successful!', user: { id: user.id, email: user.email } });

  } catch (error) {
    console.error('Sign-in error:', error);
    res.status(500).json({ message: 'Server error during sign-in.' });
  }
};


const forgotPassword = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'Email is required for password reset.' });
  }

  try {
    const user = await userModel.findUserByEmail(email);

   
    if (!user) {
      return res.status(200).json({ 
        message: 'If an account with that email exists, a password reset link has been sent.' 
      });
    }

    // NOTE: In a complete application, you would generate a token, save it to the DB, and send an email here.

    // Confirmation message
    res.status(200).json({ 
      message: 'If an account with that email exists, a password reset link has been sent.' 
    });

  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ message: 'Server error during password reset.' });
  }
};

module.exports = {
  signIn,
  forgotPassword
};
