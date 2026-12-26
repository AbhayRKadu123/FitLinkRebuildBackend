
import express from 'express';

import {
  registerFCMToken, getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  getisanyunreadnotivication,
  deleteNotification,
} from '../controllers/NotificationController.js';
import authMiddleware from '../middleware/authMiddleware.js';
const fcmrouter = express.Router();







// Get all notifications
fcmrouter.get('/', authMiddleware, getNotifications);

// Mark all notifications as read
fcmrouter.patch('/read-all', authMiddleware, markAllNotificationsAsRead);

// Mark a single notification as read
fcmrouter.patch('/:id/read', authMiddleware, markNotificationAsRead);

// Delete a notification
fcmrouter.delete('/:id', authMiddleware, deleteNotification);


// Register or update FCM token
fcmrouter.post('/register-token', authMiddleware, registerFCMToken);
fcmrouter.get('/unread-status', authMiddleware, getisanyunreadnotivication);

export default fcmrouter;
