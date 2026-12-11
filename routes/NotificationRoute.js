
import express from 'express';

import {
  registerFCMToken,
} from '../controllers/NotificationController.js';
import authMiddleware from '../middleware/authMiddleware.js';
const fcmrouter = express.Router();

// Register or update FCM token
fcmrouter.post('/register-token', authMiddleware, registerFCMToken);

export default fcmrouter;
