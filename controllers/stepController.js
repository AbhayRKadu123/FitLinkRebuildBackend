import StepActivity from '../models/StepActivity.js';


// POST /steps/sync
export const syncSteps = async (req, res) => {
    try {
        const userId = req.user.id;

        const {
            date,
            steps,
            goal = 10000,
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

        // Save the highest step count received for this day.
        // This prevents an older sensor update from reducing steps.
        const activity = await StepActivity.findOneAndUpdate(
            { userId, date },
            {
                $max: { steps },
                $set: { goal },
                $setOnInsert: { userId, date },
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
            }
        );

        // Calculate stats from the saved step count
        activity.distance = Number(
            (activity.steps * 0.0007).toFixed(2)
        );

        activity.calories = Math.round(
            activity.steps * 0.04
        );

        await activity.save();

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
                message: 'Valid date is required',
            });
        }

        // Get today's record, or create a zero-step record
        const activity = await StepActivity.findOneAndUpdate(
            { userId, date },
            {
                $setOnInsert: {
                    userId,
                    date,
                    steps: 0,
                    goal: 10000,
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