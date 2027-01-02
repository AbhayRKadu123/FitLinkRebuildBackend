import Post from '../models/Post.js';
import cloudinary from '../config/cloudinary.js';

export const createPost = async (req, res) => {
  try {
    const { postType } = req.query;
    const { caption, workoutId } = req.body;

    if (!['image', 'workout'].includes(postType)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid post type',
      });
    }

    const postData = {
      userId: req.user.id,
      postType,
      caption: caption || '',
    };

    // IMAGE POST
    if (postType === 'image') {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'Please select an image',
        });
      }

      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: 'fitlink/posts',
            resource_type: 'image',
          },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result);
            }
          }
        );

        stream.end(req.file.buffer);
      });

      postData.imageUrl = uploadResult.secure_url;
      postData.cloudinaryPublicId = uploadResult.public_id;
    }

    // WORKOUT POST
    if (postType === 'workout') {
      if (!workoutId) {
        return res.status(400).json({
          success: false,
          message: 'Workout ID is required',
        });
      }

      postData.workoutId = workoutId;
    }

    const post = await Post.create(postData);

    return res.status(201).json({
      success: true,
      message: 'Post created successfully',
      post,
    });

  } catch (error) {
    console.error('Create Post Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to create post',
    });
  }
};