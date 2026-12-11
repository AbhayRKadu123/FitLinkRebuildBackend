
import User from '../models/User.js';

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
