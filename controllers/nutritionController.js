
import User from '../models/User.js';
import FoodItem from '../models/FoodItem.js';
import mongoose from 'mongoose';
// import FoodItem from '../models/FoodItem.js';
import DailyNutrition from '../models/DailyNutrition.js';
import { sendTestNotification } from "../services/notificationService.js"
import createNotification from "../utils/createNotification.js"
// GET NUTRITION PROFILE
export const getNutritionProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Nutrition profile fetched successfully',
            nutritionProfile: user.nutritionProfile
        });

    } catch (error) {
        console.error('Get Nutrition Profile Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch nutrition profile',
            error: error.message
        });
    }
};


// UPDATE NUTRITION PROFILE
export const updateNutritionProfile = async (req, res) => {
    try {
        const {
            calories,
            protein,
            carbs,
            fats,
            weight,
            goal,
            dietType
        } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        const updates = {
            calories,
            protein,
            carbs,
            fats,
            weight,
            goal,
            dietType
        };

        const allowedFields = [
            'calories',
            'protein',
            'carbs',
            'fats',
            'weight',
            'goal',
            'dietType'
        ];

        for (const field of allowedFields) {
            if (updates[field] !== undefined) {
                if (
                    typeof updates[field] !== 'string' &&
                    (typeof updates[field] !== 'number' ||
                        !Number.isFinite(updates[field]))
                ) {
                    return res.status(400).json({
                        success: false,
                        message: `Invalid value for ${field}`
                    });
                }

                user.nutritionProfile[field] = updates[field];
            }
        }

        await user.save();

        return res.status(200).json({
            success: true,
            message: 'Nutrition profile updated successfully',
            nutritionProfile: user.nutritionProfile
        });

    } catch (error) {
        console.error('Update Nutrition Profile Error:', error);

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Failed to update nutrition profile',
            error: error.message
        });
    }
};

export const searchFoodItems = async (req, res) => {
    try {
        const search = (req.query.search || '').trim();

        if (!search) {
            return res.status(200).json({
                success: true,
                count: 0,
                foods: [],
            });
        }

        // Escape special regex characters so the search is safe.
        const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        const foods = await FoodItem.find({
            isActive: true,
            name: {
                $regex: escapedSearch,
                $options: 'i',
            },
        })
            .select('name category foodType nutritionPer100g servingSize servingUnit')
            .sort({ name: 1 })
            .limit(30)
            .lean();

        return res.status(200).json({
            success: true,
            count: foods.length,
            foods,
        });

    } catch (error) {
        console.error('Food Search Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to search food items.',
        });
    }
};



// Get today's date using Indian timezone
const getTodayDate = () => {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).formatToParts(new Date());

    const dateParts = {};
    parts.forEach(({ type, value }) => {
        dateParts[type] = value;
    });

    return `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
};

// Round nutrition values
const roundValue = (value) =>
    Math.round((value + Number.EPSILON) * 100) / 100;

// Calculate nutrition based on grams
const calculateNutrition = (food, quantity) => {
    const multiplier = quantity / 100;
    const nutrition = food.nutritionPer100g;

    return {
        calories: roundValue(nutrition.calories * multiplier),
        protein: roundValue(nutrition.protein * multiplier),
        carbs: roundValue(nutrition.carbs * multiplier),
        fats: roundValue(nutrition.fats * multiplier),
        fiber: roundValue((nutrition.fiber || 0) * multiplier),
        sugar: roundValue((nutrition.sugar || 0) * multiplier),
    };
};

// Calculate totals for the complete day
const calculateDailyTotals = (meals) => {
    const totals = {
        calories: 0,
        protein: 0,
        carbs: 0,
        fats: 0,
        fiber: 0,
        sugar: 0,
    };

    meals.forEach((meal) => {
        meal.foods.forEach((food) => {
            Object.keys(totals).forEach((key) => {
                totals[key] += food.nutrition[key] || 0;
            });
        });
    });

    Object.keys(totals).forEach((key) => {
        totals[key] = roundValue(totals[key]);
    });

    return totals;
};

// ADD FOOD TO TODAY'S LOG

export const addFoodToDailyLog = async (req, res) => {
    try {
        const userId = req.user.id;
        const { foodId, quantity, mealType } = req.body;

        const goalcal = 2200;

        if (!mongoose.Types.ObjectId.isValid(foodId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid food ID.',
            });
        }

        const amount = Number(quantity);

        if (!Number.isFinite(amount) || amount <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Quantity must be greater than zero.',
            });
        }

        const validMeals = [
            'Breakfast',
            'Lunch',
            'Dinner',
            'Snacks',
        ];

        if (!validMeals.includes(mealType)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid meal type.',
            });
        }

        const food = await FoodItem.findOne({
            _id: foodId,
            isActive: true,
        });

        if (!food) {
            return res.status(404).json({
                success: false,
                message: 'Food item not found.',
            });
        }

        const nutrition = calculateNutrition(food, amount);
        const today = getTodayDate();

        // Find today's nutrition document
        let dailyLog = await DailyNutrition.findOne({
            userId,
            date: today,
        });

        // Create document if it doesn't exist
        if (!dailyLog) {
            dailyLog = new DailyNutrition({
                userId,
                date: today,
            });
        }

        // Find selected meal
        let meal = dailyLog.meals.find(
            (item) => item.mealType === mealType
        );

        if (!meal) {
            dailyLog.meals.push({
                mealType,
                foods: [],
            });

            meal = dailyLog.meals.find(
                (item) => item.mealType === mealType
            );
        }

        // Add food
        meal.foods.push({
            foodId: food._id,
            foodName: food.name,
            quantity: amount,
            unit: 'g',
            nutrition,
        });

        // Calculate updated daily totals
        dailyLog.dailyTotals = calculateDailyTotals(
            dailyLog.meals
        );

        // Save food entry first
        await dailyLog.save();

        // Check calorie goal after updating totals
        const caloriesConsumed = dailyLog.dailyTotals.calories;

        if (
            caloriesConsumed >= goalcal &&
            !dailyLog.isNotified
        ) {
            try {
                const userDetails = await User.findById(userId)
                    .select('notificationToken');

                if (userDetails?.notificationToken) {
                    await sendTestNotification({
                        fcmToken: userDetails.notificationToken,
                        title: '🔥 Daily Calorie Goal Achieved!',
                        body: `Amazing work! You've reached your daily calorie goal of ${goalcal} kcal. Keep up the great work!`,
                    });
                    await createNotification({
                        userId: req.user.id,
                        title: '🔥 Daily Calorie Goal Achieved!',
                        message: `Amazing work! You've reached your daily calorie goal of ${goalcal} kcal. Keep up the great work!`,
                        type: 'workout',
                    });

                    dailyLog.isNotified = true;
                    await dailyLog.save();

                    console.log('Calorie goal notification sent!');
                }
            } catch (notificationError) {
                // Food remains saved even if notification fails
                console.error(
                    'Calorie Notification Error:',
                    notificationError.message
                );
            }
        }

        return res.status(201).json({
            success: true,
            message: 'Food added successfully.',
            dailyLog,
        });

    } catch (error) {
        console.error('Add Food Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to add food.',
            error: error.message,
        });
    }
};
export const getUserNutritionData = async (req, res) => {
    try {
        const userId = req.user.id;
        const today = getTodayDate();

        // Daily calorie goal (temporary fixed value)
        const calorieGoal = 2200;

        // Get today's nutrition document
        const dailyLog = await DailyNutrition.findOne({
            userId,
            date: today,
        });

        // Get consumed calories
        const caloriesConsumed =
            dailyLog?.dailyTotals?.calories || 0;

        // Calculate remaining calories
        const caloriesLeft = Math.max(
            calorieGoal - caloriesConsumed,
            0
        );

        // Calculate calories exceeded
        const caloriesOver = Math.max(
            caloriesConsumed - calorieGoal,
            0
        );

        // Calculate progress percentage
        const progress = Math.min(
            (caloriesConsumed / calorieGoal) * 100,
            100
        );

        return res.status(200).json({
            success: true,
            nutrition: {
                date: today,
                calorieGoal,
                caloriesConsumed,
                caloriesLeft,
                caloriesOver,
                progress: Number(progress.toFixed(1)),
                goalCompleted: caloriesConsumed >= calorieGoal,
            },
        });

    } catch (error) {
        console.error('Fetch User Nutrition Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch nutrition data.',
            error: error.message,
        });
    }
};

// GET TODAY'S NUTRITION
export const getTodayNutrition = async (req, res) => {
    try {
        const userId = req.user.id;
        const today = getTodayDate();

        const dailyLog = await DailyNutrition.findOne({
            userId,
            date: today,
        });

        return res.status(200).json({
            success: true,
            dailyLog: dailyLog || null,
        });

    } catch (error) {
        console.error('Get Nutrition Error:', error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch today's nutrition.",
            error: error.message,
        });
    }
};

// DELETE FOOD FROM TODAY'S LOG
export const deleteFoodFromDailyLog = async (req, res) => {
    try {
        const userId = req.user.id;
        const { foodLogId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(foodLogId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid food log ID.',
            });
        }

        const today = getTodayDate();

        const dailyLog = await DailyNutrition.findOne({
            userId,
            date: today,
        });

        if (!dailyLog) {
            return res.status(404).json({
                success: false,
                message: "Today's nutrition log not found.",
            });
        }

        let foodFound = false;

        for (const meal of dailyLog.meals) {
            const foodIndex = meal.foods.findIndex(
                (food) => food._id.toString() === foodLogId
            );

            if (foodIndex !== -1) {
                meal.foods.splice(foodIndex, 1);
                foodFound = true;
                break;
            }
        }

        if (!foodFound) {
            return res.status(404).json({
                success: false,
                message: 'Logged food not found.',
            });
        }

        dailyLog.dailyTotals = calculateDailyTotals(
            dailyLog.meals
        );

        await dailyLog.save();

        return res.status(200).json({
            success: true,
            message: 'Food deleted successfully.',
            dailyLog,
        });

    } catch (error) {
        console.error('Delete Food Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to delete food.',
            error: error.message,
        });
    }
};

// Get today's date in Indian timezone
const GetTodayDate = () => {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).formatToParts(new Date());

    const dateParts = {};

    parts.forEach(({ type, value }) => {
        dateParts[type] = value;
    });

    return `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
};

// Add or subtract days without timezone issues
const getDateOffset = (dateString, offset) => {
    const [year, month, day] = dateString.split('-').map(Number);

    const date = new Date(Date.UTC(year, month - 1, day + offset));

    return date.toISOString().split('T')[0];
};

// Weekly Nutrition Overview
export const getWeeklyNutritionOverview = async (req, res) => {
    try {
        const userId = req.user.id;

        // 1. Get user's nutrition goals
        const user = await User.findById(userId)
            .select('nutritionProfile');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found.',
            });
        }

        const goals = {
            calories: user.nutritionProfile?.calories || 2200,
            protein: user.nutritionProfile?.protein || 150,
            carbs: user.nutritionProfile?.carbs || 250,
            fats: user.nutritionProfile?.fats || 65,
        };

        // 2. Calculate last 7 days (including today)
        const today = GetTodayDate();
        const startDate = getDateOffset(today, -6);

        // 3. Fetch daily nutrition documents
        const dailyRecords = await DailyNutrition.find({
            userId,
            date: {
                $gte: startDate,
                $lte: today,
            },
        }).lean();

        // 4. Create lookup by date
        const recordsByDate = {};

        dailyRecords.forEach(record => {
            recordsByDate[record.date] = record;
        });

        // 5. Generate all 7 days, including days with no logs
        const weeklyData = [];

        for (let i = 0; i < 7; i++) {
            const date = getDateOffset(startDate, i);
            const record = recordsByDate[date];

            const totals = record?.dailyTotals || {};

            const calories = Number(totals.calories || 0);
            const protein = Number(totals.protein || 0);
            const carbs = Number(totals.carbs || 0);
            const fats = Number(totals.fats || 0);

            const difference = calories - goals.calories;

            let status = 'no-data';

            if (record) {
                if (difference > 0) {
                    status = 'above-goal';
                } else if (difference < 0) {
                    status = 'below-goal';
                } else {
                    status = 'on-target';
                }
            }

            const dateObject = new Date(`${date}T12:00:00Z`);

            const dayName = dateObject.toLocaleDateString('en-US', {
                weekday: 'short',
                timeZone: 'UTC',
            });

            weeklyData.push({
                date,
                day: dayName,
                hasLog: Boolean(record),

                calories,
                protein,
                carbs,
                fats,

                calorieGoal: goals.calories,
                difference,

                status,
            });
        }

        // 6. Only count days on which food was logged
        const loggedDays = weeklyData.filter(day => day.hasLog);

        const totalCalories = loggedDays.reduce(
            (sum, day) => sum + day.calories, 0
        );

        const totalProtein = loggedDays.reduce(
            (sum, day) => sum + day.protein, 0
        );

        const totalCarbs = loggedDays.reduce(
            (sum, day) => sum + day.carbs, 0
        );

        const totalFats = loggedDays.reduce(
            (sum, day) => sum + day.fats, 0
        );

        const average = (total) => {
            return loggedDays.length
                ? Number((total / loggedDays.length).toFixed(1))
                : 0;
        };

        // 7. Goal performance
        const aboveDays = loggedDays.filter(
            day => day.status === 'above-goal'
        );

        const belowDays = loggedDays.filter(
            day => day.status === 'below-goal'
        );

        const onTargetDays = loggedDays.filter(
            day => day.status === 'on-target'
        );

        const totalAboveGoal = aboveDays.reduce(
            (sum, day) => sum + day.difference, 0
        );

        const totalBelowGoal = belowDays.reduce(
            (sum, day) => sum + Math.abs(day.difference), 0
        );

        // 8. Send response
        return res.status(200).json({
            success: true,
            message: 'Weekly nutrition overview fetched successfully.',

            goals,

            summary: {
                daysInPeriod: 7,
                daysLogged: loggedDays.length,

                averageCalories: average(totalCalories),
                averageProtein: average(totalProtein),
                averageCarbs: average(totalCarbs),
                averageFats: average(totalFats),

                aboveGoalDays: aboveDays.length,
                belowGoalDays: belowDays.length,
                onTargetDays: onTargetDays.length,

                totalAboveGoal,
                totalBelowGoal,
            },

            weeklyData,
        });

    } catch (error) {
        console.error('Weekly Nutrition Overview Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch weekly nutrition overview.',
            error: error.message,
        });
    }
};
