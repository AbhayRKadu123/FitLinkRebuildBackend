
import mongoose from 'mongoose';

const nutritionProfileSchema = new mongoose.Schema(
    {
        calories: {
            type: Number,
            default: 2200,
            min: 500,
            max: 10000
        },
        protein: {
            type: Number,
            default: 150,
            min: 0,
            max: 1000
        },
        carbs: {
            type: Number,
            default: 250,
            min: 0,
            max: 1500
        },
        fats: {
            type: Number,
            default: 65,
            min: 0,
            max: 500
        },
        weight: {
            type: Number,
            default: 0,
            min: 0,
            max: 500
        },
        goal: {
            type: String,
            enum: [
                'Build Muscle',
                'Lose Fat',
                'Maintain Weight',
                'General Fitness'
            ],
            default: 'Build Muscle'
        },
        dietType: {
            type: String,
            enum: [
                'Vegetarian',
                'Non-Vegetarian',
                'Eggetarian',
                'Vegan'
            ],
            default: 'Vegetarian'
        }
    },
    { _id: false }
);

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            minlength: 2,
            maxlength: 50
        },

        notificationToken: {
            type: String,
            default: ''
        },

        stepgoal: {
            type: Number,
            default: 10000,
            min: 0
        },

        nutritionProfile: {
            type: nutritionProfileSchema,
            default: () => ({})
        },

        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                'Please enter a valid email address'
            ]
        },

        password: {
            type: String,
            minlength: 6,
            select: false
        },

        googleId: {
            type: String,
            default: null,
            unique: true,
            sparse: true
        },

        authProvider: {
            type: String,
            enum: ['local', 'google', 'both'],
            default: 'local'
        },
       workoutReminder: {
    enabled: {
        type: Boolean,
        default: false,
    },

    days: {
        type: [Number],
        default: [],
        // 0 = Sunday, 1 = Monday ... 6 = Saturday
    },

    // Main workout reminder
    reminderTime: {
        type: String,
        default: '18:00',
    },

    // Reminder if the workout has not been completed
    missedReminderTime: {
        type: String,
        default: '21:00',
    },

    timezone: {
        type: String,
        default: 'Asia/Kolkata',
    },

    skipIfWorkoutCompleted: {
        type: Boolean,
        default: true,
    },

    // Prevent duplicate scheduled reminders on the same day
    lastReminderDate: {
        type: String,
        default: null,
    },

    // Prevent duplicate missed-workout reminders on the same day
    lastMissedReminderDate: {
        type: String,
        default: null,
    },
},

        profileImage: {
            type: String,
            default: ''
        }
    },
    {
        timestamps: true
    }
);

const User = mongoose.model('User', userSchema);

export default User;
