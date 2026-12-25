
import express from 'express';

import {
    getNutritionProfile,
    updateNutritionProfile,
    searchFoodItems,
     addFoodToDailyLog,
    getTodayNutrition,
    getUserNutritionData,
    getWeeklyNutritionOverview,
    deleteFoodFromDailyLog,
} from '../controllers/nutritionController.js';

import authMiddleware from '../middleware/authMiddleware.js';

const nutritionrouter = express.Router();



// const router = express.Router();

// Add food to today's nutrition log
nutritionrouter.post('/foods/log', authMiddleware, addFoodToDailyLog);
// nutritionrouter.get('/getUserNutritionData', authMiddleware, getUserNutritionData);
nutritionrouter.get(
    '/analytics/weekly',
    authMiddleware,
    getWeeklyNutritionOverview
);
// Get today's nutrition log
nutritionrouter.get('/foods/log/today', authMiddleware, getTodayNutrition);

// Delete food from today's nutrition log
nutritionrouter.delete('/foods/log/:foodLogId', authMiddleware, deleteFoodFromDailyLog);

nutritionrouter.get('/profile', authMiddleware, getNutritionProfile);
nutritionrouter.get('/foods',authMiddleware, searchFoodItems);
nutritionrouter.put('/profile', authMiddleware, updateNutritionProfile);

export default nutritionrouter;
