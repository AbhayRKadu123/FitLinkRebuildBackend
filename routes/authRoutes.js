import express from 'express';

import {
    registerUser,
    loginUser,
    googleLogin
} from '../controllers/authController.js';

const router = express.Router();

// Signup
router.post('/register', registerUser);

// Login
router.post('/login', loginUser);

// Google Login / Signup
router.post('/google', googleLogin);

export default router;