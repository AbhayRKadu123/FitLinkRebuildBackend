import {
    uploadProfileImage, getWorkoutReminder,
    updateWorkoutReminder,getMyActivity,changePassword, getProfileData, GetUserDetail, UpdateUserGoals, GetUserGoals, getWorkoutStatistics
} from "../controllers/ProfileController.js";
import express from 'express';
import authMiddleware from "../middleware/authMiddleware.js";
// import getMyActivity from "../controllers/ActivityController.js";
import multer from 'multer';


// import { uploadProfileImage } from '../controllers/profileController.js';
// import UpdateUserGoals from "../controllers/ProfileController.js";
import { updateProfileData } from "../controllers/ProfileController.js";
const userRoutes = express.Router();
userRoutes.get('/getweightstatistics', authMiddleware, getWorkoutStatistics);
userRoutes.get('/my-activity', authMiddleware, getMyActivity);
userRoutes.get('/workout-reminder', authMiddleware, getWorkoutReminder);

userRoutes.put('/workout-reminder', authMiddleware, updateWorkoutReminder);
userRoutes.get('/profile-data', authMiddleware, getProfileData);
userRoutes.get('/GetUserDetail', authMiddleware, GetUserDetail);
userRoutes.put('/profile-data', authMiddleware, updateProfileData);
userRoutes.put('/update', authMiddleware, UpdateUserGoals);
userRoutes.get('/me', authMiddleware, GetUserGoals);





const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024, // 5 MB
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed'));
        }
    },
});

userRoutes.put(
    '/profile-image',
    authMiddleware,
    upload.single('profileImage'),
    uploadProfileImage
);

userRoutes.put('/change-password', authMiddleware, changePassword);

// GetUserDetail
export default userRoutes;