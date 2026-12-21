import express from 'express';

import {
    syncSteps,
    getTodaySteps,
    getStepHistory,
    updateStepGoal
} from '../controllers/stepController.js';

import authMiddleware from '../middleware/authMiddleware.js';

const steprouter = express.Router();

steprouter.post('/sync', authMiddleware, syncSteps);

steprouter.get('/today', authMiddleware, getTodaySteps);

steprouter.get('/history', authMiddleware, getStepHistory);

steprouter.put('/updateStepGoal', authMiddleware, updateStepGoal);


// updateStepGoal

export default steprouter;