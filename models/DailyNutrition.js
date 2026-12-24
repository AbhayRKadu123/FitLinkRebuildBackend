
import mongoose from 'mongoose';

const nutritionSchema = new mongoose.Schema(
    {
        calories: {
            type: Number,
            default: 0,
            min: 0,
        },
        protein: {
            type: Number,
            default: 0,
            min: 0,
        },
        carbs: {
            type: Number,
            default: 0,
            min: 0,
        },
        fats: {
            type: Number,
            default: 0,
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
    { _id: false }
);

// Individual food entry
const loggedFoodSchema = new mongoose.Schema(
    {
        foodId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'FoodItem',
            required: true,
        },

        foodName: {
            type: String,
            required: true,
            trim: true,
        },

        quantity: {
            type: Number,
            required: true,
            min: 0.01,
        },

        unit: {
            type: String,
            enum: ['g', 'ml', 'pieces', 'cups'],
            required: true,
        },

        nutrition: {
            type: nutritionSchema,
            required: true,
        },
    },
    { timestamps: true }
);

// Meal structure
const mealSchema = new mongoose.Schema(
    {
        mealType: {
            type: String,
            enum: ['Breakfast', 'Lunch', 'Dinner', 'Snacks'],
            required: true,
        },
       

        foods: {
            type: [loggedFoodSchema],
            default: [],
        },
    },
    { _id: false }
);

// Daily nutrition document
const dailyNutritionSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },

        date: {
            type: String,
            required: true,
        },
         isNotified: {
            type: Boolean,
            default: false,
        },

        meals: {
            type: [mealSchema],
            default: () => [
                { mealType: 'Breakfast', foods: [] },
                { mealType: 'Lunch', foods: [] },
                { mealType: 'Dinner', foods: [] },
                { mealType: 'Snacks', foods: [] },
            ],
        },

        dailyTotals: {
            type: nutritionSchema,
            default: () => ({
                calories: 0,
                protein: 0,
                carbs: 0,
                fats: 0,
                fiber: 0,
                sugar: 0,
            }),
        },
    },
    {
        timestamps: true,
    }
);

// One document per user per date
dailyNutritionSchema.index(
    { userId: 1, date: 1 },
    { unique: true }
);

const DailyNutrition = mongoose.model(
    'DailyNutrition',
    dailyNutritionSchema
);

export default DailyNutrition;
