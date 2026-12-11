
import mongoose from 'mongoose';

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
            required: [true, 'Password is required'],
            minlength: 6,
            select: false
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
