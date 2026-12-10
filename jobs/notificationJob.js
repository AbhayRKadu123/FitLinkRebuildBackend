
import cron from 'node-cron';
import { sendTestNotification } from '../services/notificationService.js';

// Replace this with your actual FCM token temporarily
// const TEST_FCM_TOKEN = 'YOUR_FCM_TOKEN_HERE';
const TEST_FCM_TOKEN = 'c-yOXL2pTTaXZD7HI5vTfm:APA91bEk0zl9M6kPLcKXQ2060WQl3iEDmGgVflLNxKiahB6L4hFXhRkQKK8tYQa8jo5RLzjUkSYx-O50z5nh6VVbxT2uKIeM_mkPq1TwaQwzCBN7lS0Y25A';
export const startNotificationJob = (token) => {
    if (!token) {
        console.log('No FCM token provided. Using test token for notifications.');
    }

    cron.schedule('* * * * *', async () => {

        console.log('Running notification job...');

        try {
            await sendTestNotification(TEST_FCM_TOKEN);
        } catch (error) {
            console.log('Notification job failed:', error.message);
        }

    });

    console.log('Notification scheduler started!');
};
