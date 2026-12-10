
// import { messaging } from '../config/firebase.js';

// export const sendTestNotification = async (fcmToken) => {
//     try {
//         const message = {
//             notification: {
//                 title: 'FitLink 💪',
//                 body: 'Hey! This is your automatic test notification.',
//             },
//             token: fcmToken,
//         };

//         const response = await messaging.send(message);

//         console.log('Notification sent successfully:', response);

//         return response;

//     } catch (error) {
//         console.log('Notification sending error:', error);
//         throw error;
//     }
// };


import { messaging } from '../config/firebase.js';

export const sendTestNotification = async (fcmToken) => {
  try {
    const message = {
      token: fcmToken,
      notification: {
        title: 'FitLink 💪',
        body: 'Your push notification is working!',
      },
      android: {
        priority: 'high',
        notification: {
          channelId: 'default',
          sound: 'default',
        },
      },
    };

    const response = await messaging.send(message);

    console.log('Push notification sent:', response);
    return response;
  } catch (error) {
    console.log('Push notification error:', error);
    throw error;
  }
};
