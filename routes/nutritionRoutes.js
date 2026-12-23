
import express from 'express';

import {
    getNutritionProfile,
    updateNutritionProfile
} from '../controllers/nutritionController.js';

import authMiddleware from '../middleware/authMiddleware.js';

const nutritionrouter = express.Router();

nutritionrouter.get('/profile', authMiddleware, getNutritionProfile);

nutritionrouter.put('/profile', authMiddleware, updateNutritionProfile);

export default nutritionrouter;
