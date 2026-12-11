
import { messaging } from '../config/firebase.js';

export const sendTestNotification = async ({
  fcmToken,
  title,
  body,
  imageUrl = null,
  data = {},
}) => {
  try {
    if (!fcmToken) {
      throw new Error('FCM token is required');
    }

    const message = {
      token: fcmToken,

      notification: {
        title,
        body,
        ...(imageUrl && { imageUrl }),
      },

      android: {
        priority: 'high',
        notification: {
          channelId: 'default',
          sound: 'default',
          ...(imageUrl && { imageUrl }),
        },
      },

      data: Object.fromEntries(
        Object.entries(data).map(([key, value]) => [
          key,
          String(value),
        ]),
      ),
    };

    const response = await messaging.send(message);

    console.log('Push notification sent:', response);

    return response;
  } catch (error) {
    console.log('Push notification error:', error);
    throw error;
  }
};
