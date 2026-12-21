import { getProfileData,GetUserDetail,UpdateUserGoals,GetUserGoals,getWorkoutStatistics} from "../controllers/ProfileController.js";
import express from 'express';
import authMiddleware from "../middleware/authMiddleware.js";
// import UpdateUserGoals from "../controllers/ProfileController.js";
import {updateProfileData} from "../controllers/ProfileController.js";
const userRoutes = express.Router();
userRoutes.get('/getweightstatistics', authMiddleware,getWorkoutStatistics);


userRoutes.get('/profile-data', authMiddleware, getProfileData);
userRoutes.get('/GetUserDetail', authMiddleware, GetUserDetail);
userRoutes.put('/profile-data', authMiddleware, updateProfileData);
userRoutes.put('/update', authMiddleware, UpdateUserGoals);
userRoutes.get('/me', authMiddleware, GetUserGoals);
// GetUserDetail
export default userRoutes;