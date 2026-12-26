
import User from '../models/User.js';
import mongoose from 'mongoose';
import Notification from '../models/Notification.js';
export const registerFCMToken = async (req, res) => {
  try {
    const { fcmToken } = req.body;
    console.log('Received FCM token:', fcmToken);

    // Validate FCM token
    if (!fcmToken) {
      return res.status(400).json({
        success: false,
        message: 'FCM token is required',
      });
    }

    // Get logged-in user ID from JWT middleware
    const userId = req.user.id;

    // Save or update FCM token
    const user = await User.findByIdAndUpdate(
      userId,
      { notificationToken:fcmToken },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'FCM token registered successfully',
    });

  } catch (error) {
    console.log('FCM token registration error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to register FCM token',
    });
  }
};



// GET: Fetch all notifications for the logged-in user
export const getNotifications = async (req, res) => {
    try {
        const userId = req.user.id;

        const notifications = await Notification.find({ userId })
            .sort({ createdAt: -1 })
            .limit(100)
            .lean();

        const unreadCount = await Notification.countDocuments({
            userId,
            isRead: false,
        });

        return res.status(200).json({
            success: true,
            notifications,
            unreadCount,
        });

    } catch (error) {
        console.error('Get notifications error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch notifications',
        });
    }
};


// PATCH: Mark a single notification as read
export const markNotificationAsRead = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid notification ID',
            });
        }

        const notification = await Notification.findOneAndUpdate(
            {
                _id: id,
                userId,
            },
            {
                $set: { isRead: true },
            },
            {
                new: true,
            }
        );

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found',
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Notification marked as read',
            notification,
        });

    } catch (error) {
        console.error('Mark notification as read error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to update notification',
        });
    }
};


// PATCH: Mark all notifications as read
export const markAllNotificationsAsRead = async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await Notification.updateMany(
            {
                userId,
                isRead: false,
            },
            {
                $set: { isRead: true },
            }
        );

        return res.status(200).json({
            success: true,
            message: 'All notifications marked as read',
            modifiedCount: result.modifiedCount,
        });

    } catch (error) {
        console.error('Mark all notifications as read error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to update notifications',
        });
    }
};


// DELETE: Delete a single notification
export const deleteNotification = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid notification ID',
            });
        }

        const notification = await Notification.findOneAndDelete({
            _id: id,
            userId,
        });

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found',
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Notification deleted successfully',
        });

    } catch (error) {
        console.error('Delete notification error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to delete notification',
        });
    }
};

export const getisanyunreadnotivication = async (req, res) => {
    try {
        const userId = req.user.id;

        const hasUnread = await Notification.exists({
            userId,
            isRead: false,
        });

        return res.status(200).json({
            success: true,
            hasUnread: !!hasUnread,
        });

    } catch (error) {
        console.error('Check unread notification error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to check unread notifications',
        });
    }
};