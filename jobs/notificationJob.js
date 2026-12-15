
import cron from 'node-cron';
import { sendTestNotification } from '../services/notificationService.js';
import GetUserDetails from '../utils/GetUserDetails.js';
import mongoose from 'mongoose';
import User from '../models/User.js';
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

// const mongoose = require('mongoose');

const userId = new mongoose.Types.ObjectId('6b169f6e55ec4dd0fb8fda0d');

const TEST_FCM_TOKEN = 'notificationToken';
console.log('Retrieved FCM token:', TEST_FCM_TOKEN);
// const TEST_FCM_TOKEN = 'fAuvVYQ2SkKfOQ2ns9XoHS:APA91bHtY9iLfPwgYrh9voWrLYkUnDfh9Wq229VKKSJwGCtq5bt_CSRDQ17QYFKisMUQNcJRj1OQEWhYPu1IKqpsf0KLYKEFPfxZ-HWhTtcmymGdgMr9y9E';
export const startNotificationJob = async (token) => {
    let userdetail = await GetUserDetails(userId);
console.log('User Details:', userdetail);

    if (!token) {
        console.log('No FCM token provided. Using test token for notifications.');
    }

    cron.schedule('* * * * *', async () => {

        console.log('Running notification job...');

        try {
            // await sendTestNotification({
            //     fcmToken:userdetail?.notificationToken|| TEST_FCM_TOKEN,
            //     title: randomQuote.title,
            //     body: randomQuote.body,
            //     // imageUrl: 'https://placehold.co/600x300/png',
            // });
        } catch (error) {
            console.log('Notification job failed:', error.message);
        }

    });

    console.log('Notification scheduler started!');
};
