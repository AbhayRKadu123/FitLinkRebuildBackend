
import cron from 'node-cron';
import User from '../models/User.js';
import WorkoutSession from '../models/WorkoutSession.js';
import { sendTestNotification } from '../services/notificationService.js';
import createNotification from '../utils/createNotification.js';
const convertTo24Hour = (time) => {
    if (!time || typeof time !== 'string') {
        throw new Error(`Invalid reminder time: ${time}`);
    }

    time = time.trim().toUpperCase();

    // Already in 24-hour format, e.g. 15:40
    if (/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) {
        return time;
    }

    // 12-hour format, e.g. 03:40 PM
    const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/);

    if (!match) {
        throw new Error(`Unsupported reminder time format: ${time}`);
    }

    let hours = Number(match[1]);
    const minutes = Number(match[2]);
    const modifier = match[3];

    if (hours < 1 || hours > 12 || minutes > 59) {
        throw new Error(`Invalid reminder time: ${time}`);
    }

    if (modifier === 'PM' && hours !== 12) {
        hours += 12;
    }

    if (modifier === 'AM' && hours === 12) {
        hours = 0;
    }

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
};
// Get user's local date, time and weekday
const getUserLocalDateTime = (timezone) => {
    const now = new Date();

    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: timezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        weekday: 'short',
        hourCycle: 'h23',
    }).formatToParts(now);

    const get = (type) => parts.find(p => p.type === type)?.value;

    const weekdayMap = {
        Sun: 0, Mon: 1, Tue: 2, Wed: 3,
        Thu: 4, Fri: 5, Sat: 6,
    };

    return {
        date: `${get('year')}-${get('month')}-${get('day')}`,
        time: `${get('hour')}:${get('minute')}`,
        day: weekdayMap[get('weekday')],
    };
};

// Get UTC boundaries for user's local day
const getLocalDayRange = (date, timezone) => {
    const [year, month, day] = date.split('-').map(Number);
    const localMidnightAsUTC = Date.UTC(year, month - 1, day);

    const getOffset = (timestamp) => {
        const parts = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hourCycle: 'h23',
        }).formatToParts(new Date(timestamp));

        const values = {};
        parts.forEach(p => {
            if (p.type !== 'literal') values[p.type] = Number(p.value);
        });

        return Date.UTC(
            values.year,
            values.month - 1,
            values.day,
            values.hour,
            values.minute,
            values.second
        ) - timestamp;
    };

    const startOffset = getOffset(localMidnightAsUTC);
    const start = new Date(localMidnightAsUTC - startOffset);

    const nextDayUTC = localMidnightAsUTC + 86400000;
    const endOffset = getOffset(nextDayUTC);
    const end = new Date(nextDayUTC - endOffset);

    return { start, end };
};

// Check completed workout
const hasCompletedWorkout = async (userId, date, timezone) => {
    const { start, end } = getLocalDayRange(date, timezone);

    return WorkoutSession.exists({
        userId,
        date: { $gte: start, $lt: end },
        status: 'completed',
    });
};

// Temporary notification function for testing
const sendWorkoutNotification = async (user, type) => {
    console.log('====================================');
    console.log('WORKOUT NOTIFICATION TRIGGERED');
    console.log('User ID:', user._id);
    console.log('User:', user.name || user.email);
    console.log('Notification Type:', type);
    console.log('Time:', new Date().toISOString());
    if (user?.notificationToken) {
        await sendTestNotification({
            fcmToken: user.notificationToken,
            title: '💪 Time to Complete Your Workout!',
            body: `Your scheduled workout is waiting! Stay consistent, push your limits, and complete today's workout. You've got this!`,
        });

        await createNotification({
            userId: user._id,
            title: '💪 Workout Reminder',
            message: `It's time for your scheduled workout! Stay consistent and complete today's workout. Every rep brings you closer to your goal!`,
            type: 'workout',
        });
        // dailyLog.isNotified = true;
        // await dailyLog.save();

        // console.log('Calorie goal notification sent!');
    }

    console.log('====================================');

    // Later, call your actual FCM notification function here.
};

// Start cron job
export const startWorkoutReminderCron = () => {

    cron.schedule('* * * * *', async () => {
        console.log('[Workout Cron] Checking reminders:', new Date().toISOString());

        try {
            const users = await User.find({
                'workoutReminder.enabled': true,
                'workoutReminder.days.0': { $exists: true },
            });

            for (const user of users) {
                try {
                    const reminder = user.workoutReminder;
                    const timezone = reminder.timezone || 'Asia/Kolkata';

                    const local = getUserLocalDateTime(timezone);
                    // const local = getUserLocalDateTime(timezone);
                    console.log('\n========== WORKOUT DEBUG ==========');
                    console.log('User:', user._id);
                    console.log('Enabled:', reminder.enabled);
                    console.log('Selected days:', reminder.days);
                    console.log('Today weekday:', local.day);
                    console.log('Today date:', local.date);
                    console.log('Current local time:', local.time);
                    console.log('Saved reminder time:', reminder.reminderTime);
                    console.log('Last reminder date:', reminder.lastReminderDate);
                    console.log('Skip completed:', reminder.skipIfWorkoutCompleted);
                    if (!reminder.days.includes(local.day)) {
                        console.log('❌ FAILED: Selected day does not match');
                        continue;
                    }

                    // if (local.time !== reminder.reminderTime) {
                    //     console.log('❌ FAILED: Reminder time does not match');
                    //     continue;
                    // }

                    if (reminder.lastReminderDate === local.date) {
                        console.log('❌ FAILED: Already sent today');
                        continue;
                    }

                    console.log('✅ ALL CONDITIONS PASSED');
                    console.log('🔥 TRIGGERING WORKOUT NOTIFICATION');

                    await sendWorkoutNotification(user, 'workout_reminder');
                    if (!reminder.days.includes(local.day)) {
                        continue;
                    }

                    const reminderTime24 = convertTo24Hour(reminder.reminderTime);

                    if (local.time !== reminderTime24) {
                        continue;
                    }

                    if (reminder.lastReminderDate === local.date) {
                        console.log(
                            `[Workout Cron] Already sent today to ${user._id}`
                        );
                        continue;
                    }

                    // Check if workout is already completed
                    if (reminder.skipIfWorkoutCompleted) {
                        const completed = await hasCompletedWorkout(
                            user._id,
                            local.date,
                            timezone
                        );

                        if (completed) {
                            console.log(
                                `[Workout Cron] Workout already completed. Skipping user ${user._id}`
                            );

                            reminder.lastReminderDate = local.date;
                            await user.save();
                            continue;
                        }
                    }

                    // Trigger notification
                    await sendWorkoutNotification(
                        user,
                        'workout_reminder'
                    );

                    // Save date to prevent duplicate notifications
                    reminder.lastReminderDate = local.date;
                    await user.save();

                } catch (userError) {
                    console.error(
                        `[Workout Cron] Error for user ${user._id}:`,
                        userError
                    );
                }
            }

        } catch (error) {
            console.error('[Workout Cron] Main error:', error);
        }
    });

    console.log('[Workout Cron] Started successfully');
};
