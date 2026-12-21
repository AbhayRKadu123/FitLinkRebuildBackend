
import mongoose from 'mongoose';

const userGoalSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },

    // Fitness Goal
    fitnessGoal: {
      type: String,
      enum: [
        'Lose Weight',
        'Build Muscle',
        'Maintain Weight',
        'Improve Fitness',
      ],
      default: 'Build Muscle',
      required: true,
    },

    // Weight Goal
    currentWeight: {
      type: Number,
      required: true,
      min: 0.1,
    },

    targetWeight: {
      type: Number,
      required: true,
      min: 0.1,
    },

    // Weekly Workout Goal
    weeklyWorkoutGoal: {
      type: Number,
      required: true,
      min: 1,
      max: 7,
      default: 5,
    },
  },
  {
    timestamps: true,
  }
);

const UserGoal = mongoose.model('UserGoal', userGoalSchema);

export default UserGoal;
