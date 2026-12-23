
import User from '../models/User.js';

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
