import mongoose from 'mongoose';
import User from '../models/User.js';
import WorkoutSession from '../models/WorkoutSession.js';
import GetUserDetails from '../utils/GetUserDetails.js';
// import User from '../models/User.js';
export const getProfileData = async (req, res) => {
  try {
    const userId = req.user.id;
    console.log("GetUserDetail", GetUserDetail)

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID',
      });
    }

    const objectUserId = new mongoose.Types.ObjectId(userId);

    // Fetch user details
    const user = await User.findById(objectUserId).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Count completed workouts
    const totalWorkouts = await WorkoutSession.countDocuments({
      userId: objectUserId,
      status: 'completed',
    });

    // Calculate total reps and total lifted weight
    const workoutStats = await WorkoutSession.aggregate([
      {
        $match: {
          userId: objectUserId,
          status: 'completed',
        },
      },
      {
        $unwind: '$exercises',
      },
      {
        $unwind: '$exercises.sets',
      },
      {
        $match: {
          'exercises.sets.isCompleted': { $ne: false },
        },
      },
      {
        $group: {
          _id: null,

          totalReps: {
            $sum: '$exercises.sets.reps',
          },

          totalWeight: {
            $sum: {
              $multiply: [
                '$exercises.sets.weight',
                '$exercises.sets.reps',
              ],
            },
          },
        },
      },
    ]);

    const stats = workoutStats[0] || {
      totalReps: 0,
      totalWeight: 0,
    };

    return res.status(200).json({
      success: true,
      message: 'Profile data fetched successfully',

      data: {
        name: user.name,
        email: user.email,

        workouts: totalWorkouts,
        totalReps: stats.totalReps,
        totalWeight: stats.totalWeight,

        goal: user.goal || 'Not set',
        calories: user.calories || 0,
        protein: user.protein || 0,
      },
    });

  } catch (error) {
    console.error('Get profile data error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch profile data',
      error: error.message,
    });
  }
};
export const updateProfileData = async (req, res) => {
  try {
    const userId = req.user.id;
    const { steps } = req.body;
  }
  catch (error) {
    console.error('Update profile data error:', error);
  }
}

export const GetUserDetail = async (req, res) => {
  try {
    const userDetails = await GetUserDetails(req.user.id);
    console.log("get user details", userDetails)

    if (!userDetails) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User details fetched successfully",
      user: userDetails,
    });

  } catch (err) {
    console.error("GetUserDetail Error:", err);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};


import UserGoal from '../models/UserGoal.js';

export const UpdateUserGoals = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
      fitnessGoal,
      currentWeight,
      targetWeight,
      weeklyWorkoutGoal,
    } = req.body;

    // Validate required fields
    if (
      !fitnessGoal ||
      currentWeight === undefined ||
      targetWeight === undefined ||
      weeklyWorkoutGoal === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: 'All goal fields are required.',
      });
    }

    // Validate fitness goal
    const allowedGoals = [
      'Lose Weight',
      'Build Muscle',
      'Maintain Weight',
      'Improve Fitness',
    ];

    if (!allowedGoals.includes(fitnessGoal)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid fitness goal.',
      });
    }

    // Validate weights
    if (
      !Number.isFinite(Number(currentWeight)) ||
      !Number.isFinite(Number(targetWeight)) ||
      Number(currentWeight) <= 0 ||
      Number(targetWeight) <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please enter valid weight values.',
      });
    }

    // Validate weekly workout goal
    const weeklyGoal = Number(weeklyWorkoutGoal);

    if (
      !Number.isInteger(weeklyGoal) ||
      weeklyGoal < 1 ||
      weeklyGoal > 7
    ) {
      return res.status(400).json({
        success: false,
        message: 'Weekly workout goal must be between 1 and 7.',
      });
    }

    // Create or update goals
    const updatedGoals = await UserGoal.findOneAndUpdate(
      { userId },
      {
        $set: {
          fitnessGoal,
          currentWeight: Number(currentWeight),
          targetWeight: Number(targetWeight),
          weeklyWorkoutGoal: weeklyGoal,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: 'Your goals have been updated successfully.',
      data: updatedGoals,
    });

  } catch (error) {
    console.error('Update user goals error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to update user goals.',
      error: error.message,
    });
  }
};

export const GetUserGoals = async (req, res) => {
  try {
    const userId = req.user.id;

    const goals = await UserGoal.findOne({ userId });

    return res.status(200).json({
      success: true,
      message: 'Goals fetched successfully.',
      data: goals,
    });
  } catch (error) {
    console.error('Get user goals error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch user goals.',
    });
  }
};

export const getWorkoutStatistics = async (req, res) => {
  try {
    console.log('Workout Statistics:', req.user.id);
    const userId = new mongoose.Types.ObjectId(req.user.id);
    // const userId = req.user.id;
    const result = await WorkoutSession.aggregate([
      {
        $match: {
          userId,
          status: 'completed',
        },
      },
      {
        $facet: {
          // Total completed workout sessions
          workoutStats: [
            {
              $count: 'totalWorkouts',
            },
          ],

          // Total weight lifted, reps and completed sets
          exerciseStats: [
            {
              $unwind: '$exercises',
            },
            {
              $unwind: '$exercises.sets',
            },
            {
              $match: {
                'exercises.sets.isCompleted': true,
              },
            },
            {
              $group: {
                _id: null,

                totalReps: {
                  $sum: {
                    $ifNull: ['$exercises.sets.reps', 0],
                  },
                },

                totalWeightLifted: {
                  $sum: {
                    $multiply: [
                      {
                        $ifNull: ['$exercises.sets.weight', 0],
                      },
                      {
                        $ifNull: ['$exercises.sets.reps', 0],
                      },
                    ],
                  },
                },

                totalSets: {
                  $sum: 1,
                },
              },
            },
          ],
        },
      },
    ]);

    const workoutStats = result[0]?.workoutStats[0] || {};
    const exerciseStats = result[0]?.exerciseStats[0] || {};
    console.log('Workout Statistics:', {
      totalWorkouts: workoutStats.totalWorkouts || 0,
      totalWeightLifted: exerciseStats.totalWeightLifted || 0,
      totalReps: exerciseStats.totalReps || 0,
      totalSets: exerciseStats.totalSets || 0,
    });
    return res.status(200).json({
      success: true,
      message: 'Workout statistics fetched successfully',

      data: {
        totalWorkouts: workoutStats.totalWorkouts || 0,
        totalWeightLifted: exerciseStats.totalWeightLifted || 0,
        totalReps: exerciseStats.totalReps || 0,
        totalSets: exerciseStats.totalSets || 0,
      },
    });

  } catch (error) {
    console.error('Workout statistics error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch workout statistics',
      error: error.message,
    });
  }
};