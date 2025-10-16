
import express from 'express';
import { signIn } from '../controllers/authController';
const router = express.Router();

// POST /api/auth/signin
router.post('/signin', signIn);

module.exports = router;