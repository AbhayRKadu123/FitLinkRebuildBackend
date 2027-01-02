import express from 'express';

import { createPost } from '../controllers/postController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import uploadPostImage from '../middleware/uploadPostImage.js';
const postrouter = express.Router();

postrouter.post(
  '/newpost',
  authMiddleware,
   (req, res, next) => {
    if (req.query.postType === 'image') {
      return uploadPostImage.single('image')(req, res, next);
    }

    next();
  },
  createPost
);


export default postrouter;