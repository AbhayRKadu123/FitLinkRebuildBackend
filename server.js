
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import routineRoutes from './routes/workoutroute.js';
import userRoutes from './routes/UserRouter.js';
import  homepagerouter from './routes/HomePageRoutes.js'
import stepRoutes from './routes/stepRoutes.js';
import fcmrouter from './routes/NotificationRoute.js';
import './config/firebase.js';
import { startWorkoutReminderCron } from './cron/workoutReminderCron.js';
import { seedFoodItems } from './utils/foodItems.js';
import postrouter from './routes/postRoutes.js';
// import nutritionRoutes from './routes/nutritionRoutes.js';
import nutritionrouter from './routes/nutritionRoutes.js';
import { startNotificationJob } from './jobs/notificationJob.js';
// import "./config/googleAuth.js";
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/', async (req, res) => {
    res.status(200).send('FitLink Backend is running!');
});
app.use('/api/homepagedata',homepagerouter)
app.use('/api/notifications', fcmrouter);
// postrouter
app.use('/api/notifications', fcmrouter);
app.use('/api/posts', postrouter);  

app.use('/api/userinfo', userRoutes);

app.use('/api/routines', routineRoutes);
app.use('/api/nutrition', nutritionrouter);
app.use('/api/auth', authRoutes);
// Server configuration
app.use('/api/steps', stepRoutes);
const PORT = process.env.PORT || 5000;

// Start server
const startServer = async () => {
    try {
        await connectDB();
        // seedFoodItems()
        startWorkoutReminderCron();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            startNotificationJob();
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
