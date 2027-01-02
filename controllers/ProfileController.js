import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
// import User from '../models/User.js';
import User from '../models/User.js';
import cloudinary from '../config/cloudinary.js';
import WorkoutSession from '../models/WorkoutSession.js';
import GetUserDetails from '../utils/GetUserDetails.js';
// import User from '../models/User.js';

import Post from '../models/Post.js';

export const getMyActivity = async (req, res) => {
  try {
    const { type } = req.query;
    const userId = req.user.id;
    console.log('Get My Activity:', { type, userId });

    if (type === 'posts') {
      const page = Math.max(parseInt(req.query.page) || 1, 1);
      const limit = Math.min(Math.max(parseInt(req.query.limit) || 9, 1), 30);
      const skip = (page - 1) * limit;

      const filter = {
        userId,
        postType: 'image',
      };

      const [posts, totalPosts] = await Promise.all([
        Post.find(filter)
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit)
          .select('imageUrl caption createdAt')
          .lean(),

        Post.countDocuments(filter),
      ]);
console.log('Get My Activity - Posts:', { posts, totalPosts });
      return res.status(200).json({
        success: true,
        type: 'posts',
        posts,
        pagination: {
          currentPage: page,
          limit,
          totalPosts,
          totalPages: Math.ceil(totalPosts / limit),
          hasNextPage: page * limit < totalPosts,
          hasPrevPage: page > 1,
        },
      });
    }

    return res.status(400).json({
      success: false,
      message: 'Invalid type. Use posts.',
    });

  } catch (error) {
    console.log('Get My Activity Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch activity',
    });
  }
};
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



export const uploadProfileImage = async (req, res) => {
    try {
      console.log("uploadprofileimg err")
        const userId = req.user.id;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please select an image',
            });
        }

        // Upload image to Cloudinary
        const uploadResult = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    folder: 'fitlink/profile-images',
                    resource_type: 'image',
                    transformation: [
                        { width: 500, height: 500, crop: 'limit' },
                    ],
                },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            );

            stream.end(req.file.buffer);
        });

        // Get user's previous profile image
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }

        // Save new Cloudinary URL
        user.profileImage = uploadResult.secure_url;
        await user.save();

        return res.status(200).json({
            success: true,
            message: 'Profile image uploaded successfully',
            profileImage: user.profileImage,
        });

    } catch (error) {
        console.error('Profile image upload error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to upload profile image',
        });
    }
};


export const changePassword = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
      currentPassword,
      newPassword,
      confirmNewPassword,
    } = req.body;

    if (!currentPassword || !newPassword || !confirmNewPassword) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required',
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 8 characters',
      });
    }

    if (newPassword !== confirmNewPassword) {
      return res.status(400).json({
        success: false,
        message: 'New passwords do not match',
      });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        success: false,
        message: 'New password must be different',
      });
    }

   const user = await User.findById(userId).select('+password');
    console.log("password",user)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Google-only accounts may not have a password yet.
    if (!user.password) {
      return res.status(400).json({
        success: false,
        message: 'This account does not have a password. Please use the set-password option.',
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect',
      });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Password changed successfully',
    });

  } catch (error) {
    console.error('Change password error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to change password',
    });
  }
};

// GET WORKOUT REMINDER SETTINGS
export const getWorkoutReminder = async (req, res) => {
  try {
    console.log("getupdateWorkoutReminder")
    const user = await User.findById(req.user.id)
      .select('workoutReminder');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    return res.status(200).json({
      success: true,
      workoutReminder: user.workoutReminder,
    });

  } catch (error) {
    console.error('Get workout reminder error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch workout reminder settings',
    });
  }
};


// UPDATE WORKOUT REMINDER SETTINGS

export const updateWorkoutReminder = async (req, res) => {
    try {
      console.log("err is here bro",req.body)
        const {
            enabled,
            days,
            reminderTime,
            // missedReminderTime,
            timezone,
            skipIfWorkoutCompleted,
        } = req.body;

        // Basic validation
        if (
            typeof enabled !== 'boolean' ||
            !Array.isArray(days) ||
            typeof reminderTime !== 'string' ||
            // typeof missedReminderTime !== 'string' ||
            typeof timezone !== 'string' ||
            typeof skipIfWorkoutCompleted !== 'boolean'
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid reminder settings',
            });
        }

        // Validate selected days
        const validDays = days.every(
            day => Number.isInteger(day) && day >= 0 && day <= 6
        );

        if (!validDays || new Set(days).size !== days.length) {
            return res.status(400).json({
                success: false,
                message: 'Invalid workout days',
            });
        }

        // Validate both reminder times
        const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;

        if (!timeRegex.test(reminderTime)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid workout reminder time',
            });
        }

        // if (!timeRegex.test(missedReminderTime)) {
        //     return res.status(400).json({
        //         success: false,
        //         message: 'Invalid missed workout reminder time',
        //     });
        // }

        // Validate timezone
        try {
            Intl.DateTimeFormat('en-US', { timeZone: timezone });
        } catch {
            return res.status(400).json({
                success: false,
                message: 'Invalid timezone',
            });
        }

        // At least one day is required when reminders are enabled
        if (enabled && days.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Select at least one workout day',
            });
        }

        // Find user
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }

        // Update reminder settings
        user.set('workoutReminder.enabled', enabled);
        user.set('workoutReminder.days', days);
        user.set('workoutReminder.reminderTime', reminderTime);
        // user.set('workoutReminder.missedReminderTime', missedReminderTime);
        user.set('workoutReminder.timezone', timezone);
        user.set(
            'workoutReminder.skipIfWorkoutCompleted',
            skipIfWorkoutCompleted
        );

        await user.save();

        return res.status(200).json({
            success: true,
            message: 'Workout reminder settings saved successfully',
            workoutReminder: user.workoutReminder,
        });

    } catch (error) {
        console.error('Update workout reminder error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to update workout reminder settings',
        });
    }
};
