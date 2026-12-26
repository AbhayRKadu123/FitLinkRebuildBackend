import StepActivity from '../models/StepActivity.js';
import createNotification from "../utils/createNotification.js"

import { sendTestNotification } from '../services/notificationService.js';
import User from '../models/User.js';
import GetUserDetails from '../utils/GetUserDetails.js';
// POST /steps/sync
// TEST_FCM_TOKEN=""

export const syncSteps = async (req, res) => {
    try {
        const userId = req.user.id;
        let userDetails = await GetUserDetails(req.user.id);
        let goal = 0
        let userdetails = await User.findById(userId);
        console.log("userdetails=", userdetails?.stepgoal)
        goal = userdetails?.stepgoal||1000;

        const {
            date,
            steps,

        } = req.body;

        // Validation
        if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
            return res.status(400).json({
                success: false,
                message: 'Valid date is required (YYYY-MM-DD)',
            });
        }

        if (
            !Number.isInteger(steps) ||
            steps < 0 ||
            !Number.isInteger(goal) ||
            goal <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid steps or goal',
            });
        }

        // Save the highest step count.
        const activity = await StepActivity.findOneAndUpdate(
            { userId, date },
            {
                $max: { steps },
                $set: { goal },
                $setOnInsert: {
                    userId,
                    date,
                    tenKNotificationSent: false,
                },
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
            }
        );

        // Calculate stats
        activity.distance = Number(
            (activity.steps * 0.0007).toFixed(2)
        );

        activity.calories = Math.round(
            activity.steps * 0.04
        );

        await activity.save();

        // Check dynamic daily goal
        if (activity.steps >= goal) {

            // Claim notification only once
            const claimed = await StepActivity.findOneAndUpdate(
                {
                    _id: activity._id,
                    tenKNotificationSent: { $ne: true },
                },
                {
                    $set: { tenKNotificationSent: true },
                },
                { new: true }
            );

            if (claimed) {
                try {
                    const user = await User.findById(userId)
                        .select('notificationToken');

                    if (userDetails?.notificationToken) {
                        console.log('Sending step goal notification to user:', userId);
                        await sendTestNotification({
                            fcmToken: userDetails?.notificationToken,
                            title: 'Daily Step Goal Completed! 🎉',
                            body: `Amazing work! You completed your ${goal} step goal today. Keep moving!`,
                        });
                          await createNotification({
                                                userId: req.user.id,
                                                title: 'Daily Step Goal Completed! 🎉',
                                                message: `Amazing work! You completed your ${goal} step goal today. Keep moving!`,
                                                type: 'workout',
                                            });
                        

                        console.log('Step goal notification sent!');
                    } else {
                        console.log('No FCM token found.');
                    }
                } catch (notificationError) {
                    console.log('Notification error:', notificationError);

                    // Allow retry on next sync if sending fails.
                    await StepActivity.updateOne(
                        { _id: activity._id },
                        { $set: { tenKNotificationSent: false } }
                    );
                }
            }
        }

        return res.status(200).json({
            success: true,
            message: 'Steps synced successfully',
            data: activity,
        });

    } catch (error) {
        console.log('Sync steps error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to sync steps',
            error: error.message,
        });
    }
};
// GET /steps/today?date=YYYY-MM-DD
export const getTodaySteps = async (req, res) => {
    try {
        const userId = req.user.id;
        const { date } = req.query;

        if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
            return res.status(400).json({
                success: false,
                message: 'Valid date is required (YYYY-MM-DD)',
            });
        }

        // Get user's step goal
        const user = await User.findById(userId).select('stepgoal');

        const goal = user?.stepgoal ?? 10000;

        // Get today's step activity
        const activity = await StepActivity.findOneAndUpdate(
            { userId, date },
            {
                $set: {
                    goal: goal,
                },
                $setOnInsert: {
                    userId,
                    date,
                    steps: 0,
                    distance: 0,
                    calories: 0,
                },
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
            }
        );

        return res.status(200).json({
            success: true,
            message: 'Today steps fetched successfully',
            data: activity,
        });

    } catch (error) {
        console.log('Get today steps error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch today steps',
            error: error.message,
        });
    }
};

// import User from '../models/User.js';
// import StepActivity from '../models/StepActivity.js';

export const updateStepGoal = async (req, res) => {
  try {
    const userId = req.user.id;
    const { goal } = req.body;

    const newGoal = Number(goal);

    if (!Number.isInteger(newGoal) || newGoal < 1000 || newGoal > 100000) {
      return res.status(400).json({
        success: false,
        message: 'Step goal must be between 1000 and 100000',
      });
    }

    // Update user step goal
    const user = await User.findByIdAndUpdate(
      userId,
      { $set: { stepgoal: newGoal } },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Get today's date
    const today = new Date().toLocaleDateString('en-CA', {
      timeZone: 'Asia/Kolkata',
    });

    // Update today's step activity
    const stepData = await StepActivity.findOneAndUpdate(
      { userId, date: today },
      { $set: { goal: newGoal } },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: 'Daily step goal updated successfully',
      data: {
        goal: user.stepgoal,
        stepActivity: stepData,
      },
    });

  } catch (error) {
    console.error('Update step goal error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to update step goal',
      error: error.message,
    });
  }
};

// // GET /steps/today?date=YYYY-MM-DD
// export const getTodaySteps = async (req, res) => {
//     try {
//         const userId = req.user.id;
//         const { date } = req.query;

//         if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Valid date is required',
//             });
//         }

//         // Get today's record, or create a zero-step record
//         const activity = await StepActivity.findOneAndUpdate(
//             { userId, date },
//             {
//                 $setOnInsert: {
//                     userId,
//                     date,
//                     steps: 0,
//                     goal: goal,
//                     distance: 0,
//                     calories: 0,
//                 },
//             },
//             {
//                 new: true,
//                 upsert: true,
//                 runValidators: true,
//             }
//         );

//         return res.status(200).json({
//             success: true,
//             message: 'Today steps fetched successfully',
//             data: activity,
//         });

//     } catch (error) {
//         console.log('Get today steps error:', error);

//         return res.status(500).json({
//             success: false,
//             message: 'Failed to fetch today steps',
//             error: error.message,
//         });
//     }
// };


// GET /steps/history
export const getStepHistory = async (req, res) => {
    try {
        const userId = req.user.id;

        const history = await StepActivity.find({ userId })
            .sort({ date: -1 })
            .limit(30);

        return res.status(200).json({
            success: true,
            message: 'Step history fetched successfully',
            data: history,
        });

    } catch (error) {
        console.log('Get step history error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch step history',
            error: error.message,
        });
    }
};
export const GetNotifications = async (req, res) => {



}