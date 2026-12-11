
import cron from 'node-cron';
import { sendTestNotification } from '../services/notificationService.js';

// Replace this with your actual FCM token temporarily
// const TEST_FCM_TOKEN = 'YOUR_FCM_TOKEN_HERE';

const quotes = [
    {
        title: 'Never Give Up! 💪',
        body: 'The pain you feel today will be the strength you feel tomorrow.',
    },
    {
        title: 'Stay Consistent 🔥',
        body: 'Small progress every day adds up to big results.',
    },
    {
        title: 'No Excuses! ⚡',
        body: 'Your only competition is the person you were yesterday.',
    },
    {
        title: 'Keep Pushing! 🏋️',
        body: 'Strength does not come from what you can do. It comes from overcoming what you thought you could not.',
    },
    {
        title: 'Believe in Yourself 🚀',
        body: 'A little progress each day leads to extraordinary results.',
    },
    {
        title: 'Discipline Wins 🏆',
        body: 'Motivation gets you started. Discipline keeps you going.',
    },
    {
        title: 'One More Rep! 💥',
        body: 'You are stronger than your excuses. Show up and do the work.',
    },
];

const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];



const TEST_FCM_TOKEN = 'fqxCCf5QROmyq3kCl8M9ss:APA91bE98mB5oj1MdkF3_J60QWJWKSDwUQuYq7_MvKd2raGDNmUmFFwBl28vYkvOrH_Sc71iIvErSxo4GCd_w3OzIumAPdeiabAYrZkvvV08panV9mT1fRw';
export const startNotificationJob = (token) => {
    if (!token) {
        console.log('No FCM token provided. Using test token for notifications.');
    }

    cron.schedule('0 */5 * * *', async () => {

        console.log('Running notification job...');

        try {
            await sendTestNotification({
                fcmToken: TEST_FCM_TOKEN,
                title: randomQuote.title,
                body: randomQuote.body,
                // imageUrl: 'https://placehold.co/600x300/png',
            });
        } catch (error) {
            console.log('Notification job failed:', error.message);
        }

    });

    console.log('Notification scheduler started!');
};
