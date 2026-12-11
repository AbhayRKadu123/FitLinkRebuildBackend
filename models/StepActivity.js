import mongoose from 'mongoose';

const stepActivitySchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },

        date: {
            type: String,
            required: true, // YYYY-MM-DD
        },

        steps: {
            type: Number,
            default: 0,
            min: 0,
        },

        goal: {
            type: Number,
            default: 10000,
        },

        distance: {
            type: Number,
            default: 0,
        },
        tenKNotificationSent: {
    type: Boolean,
    default: false,
},

        calories: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true }
);

// One record per user per day
stepActivitySchema.index(
    { userId: 1, date: 1 },
    { unique: true }
);

const StepActivity = mongoose.model(
    'StepActivity',
    stepActivitySchema
);

export default StepActivity;