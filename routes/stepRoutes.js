import express from 'express';

import {
    syncSteps,
    getTodaySteps,
    getStepHistory,
} from '../controllers/stepController.js';

import authMiddleware from '../middleware/authMiddleware.js';

const steprouter = express.Router();

steprouter.post('/sync', authMiddleware, syncSteps);

steprouter.get('/today', authMiddleware, getTodaySteps);

steprouter.get('/history', authMiddleware, getStepHistory);

export default steprouter;