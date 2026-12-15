import { getProfileData,GetUserDetail } from "../controllers/ProfileController.js";
import express from 'express';
import authMiddleware from "../middleware/authMiddleware.js";
import {updateProfileData} from "../controllers/ProfileController.js";
const userRoutes = express.Router();

userRoutes.get('/profile-data', authMiddleware, getProfileData);
userRoutes.get('/GetUserDetail', authMiddleware, GetUserDetail);
userRoutes.put('/profile-data', authMiddleware, updateProfileData);

// GetUserDetail
export default userRoutes;