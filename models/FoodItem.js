
import mongoose from 'mongoose';

const foodItemSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            unique: true,
        },

        category: {
            type: String,
            enum: [
                'Vegetables',
                'Fruits',
                'Grains',
                'Pulses',
                'Dairy',
                'Eggs',
                'Meat',
                'Seafood',
                'Nuts',
                'Seeds',
                'Beverages',
                'Other',
            ],
            default: 'Other',
        },

        foodType: {
            type: String,
            enum: ['Vegetarian', 'Non-Vegetarian', 'Vegan'],
            default: 'Vegetarian',
        },

        nutritionPer100g: {
            calories: {
                type: Number,
                required: true,
                min: 0,
            },

            protein: {
                type: Number,
                required: true,
                min: 0,
            },

            carbs: {
                type: Number,
                required: true,
                min: 0,
            },

            fats: {
                type: Number,
                required: true,
                min: 0,
            },

            fiber: {
                type: Number,
                default: 0,
                min: 0,
            },

            sugar: {
                type: Number,
                default: 0,
                min: 0,
            },
        },

        servingSize: {
            type: Number,
            default: 100,
            min: 0,
        },

        servingUnit: {
            type: String,
            enum: ['g', 'ml'],
            default: 'g',
        },

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

const FoodItem = mongoose.model('FoodItem', foodItemSchema);

export default FoodItem;
