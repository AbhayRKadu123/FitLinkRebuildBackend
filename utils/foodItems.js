
const FoodItemslst = [
    // 1. Pulses and legumes (raw/dry)
    { name: 'Soy Chunks (Dry)', category: 'Pulses', foodType: 'Vegan', nutritionPer100g: { calories: 345, protein: 52, carbs: 33, fats: 0.5, fiber: 13, sugar: 7 } },
    { name: 'Soy Granules (Dry)', category: 'Pulses', foodType: 'Vegan', nutritionPer100g: { calories: 345, protein: 52, carbs: 33, fats: 0.5, fiber: 13, sugar: 7 } },
    { name: 'Moong Dal (Dry)', category: 'Pulses', foodType: 'Vegan', nutritionPer100g: { calories: 347, protein: 24, carbs: 63, fats: 1.2, fiber: 16, sugar: 6 } },
    { name: 'Whole Green Moong (Dry)', category: 'Pulses', foodType: 'Vegan', nutritionPer100g: { calories: 347, protein: 24, carbs: 63, fats: 1.2, fiber: 16, sugar: 6 } },
    { name: 'Masoor Dal (Dry)', category: 'Pulses', foodType: 'Vegan', nutritionPer100g: { calories: 352, protein: 25, carbs: 60, fats: 1.1, fiber: 11, sugar: 2 } },
    { name: 'Chana Dal (Dry)', category: 'Pulses', foodType: 'Vegan', nutritionPer100g: { calories: 364, protein: 21, carbs: 61, fats: 5.5, fiber: 12, sugar: 11 } },
    { name: 'Kabuli Chana (Dry)', category: 'Pulses', foodType: 'Vegan', nutritionPer100g: { calories: 364, protein: 19, carbs: 61, fats: 6, fiber: 17, sugar: 11 } },
    { name: 'Kala Chana (Dry)', category: 'Pulses', foodType: 'Vegan', nutritionPer100g: { calories: 360, protein: 20, carbs: 60, fats: 5.5, fiber: 17, sugar: 10 } },
    { name: 'Rajma (Dry)', category: 'Pulses', foodType: 'Vegan', nutritionPer100g: { calories: 333, protein: 24, carbs: 60, fats: 0.8, fiber: 25, sugar: 2 } },
    { name: 'Toor Dal (Dry)', category: 'Pulses', foodType: 'Vegan', nutritionPer100g: { calories: 343, protein: 22, carbs: 63, fats: 1.5, fiber: 15, sugar: 3 } },
    { name: 'Urad Dal (Dry)', category: 'Pulses', foodType: 'Vegan', nutritionPer100g: { calories: 341, protein: 25, carbs: 59, fats: 1.6, fiber: 18, sugar: 2 } },
    { name: 'Besan', category: 'Pulses', foodType: 'Vegan', nutritionPer100g: { calories: 387, protein: 22, carbs: 58, fats: 7, fiber: 11, sugar: 10 } },
    { name: 'Sattu', category: 'Pulses', foodType: 'Vegan', nutritionPer100g: { calories: 387, protein: 22, carbs: 58, fats: 7, fiber: 11, sugar: 10 } },
    { name: 'Roasted Chana', category: 'Pulses', foodType: 'Vegan', nutritionPer100g: { calories: 369, protein: 22, carbs: 58, fats: 6, fiber: 17, sugar: 10 } },
    { name: 'Lobia (Dry)', category: 'Pulses', foodType: 'Vegan', nutritionPer100g: { calories: 336, protein: 24, carbs: 60, fats: 1.3, fiber: 11, sugar: 6 } },

    // 2. Grains and cereals
    { name: 'White Rice (Raw)', category: 'Grains', foodType: 'Vegan', nutritionPer100g: { calories: 365, protein: 7.1, carbs: 80, fats: 0.7, fiber: 1.3, sugar: 0.1 } },
    { name: 'White Rice (Cooked)', category: 'Grains', foodType: 'Vegan', nutritionPer100g: { calories: 130, protein: 2.7, carbs: 28, fats: 0.3, fiber: 0.4, sugar: 0.1 } },
    { name: 'Brown Rice (Raw)', category: 'Grains', foodType: 'Vegan', nutritionPer100g: { calories: 370, protein: 7.5, carbs: 77, fats: 2.7, fiber: 3.5, sugar: 0.9 } },
    { name: 'Brown Rice (Cooked)', category: 'Grains', foodType: 'Vegan', nutritionPer100g: { calories: 123, protein: 2.7, carbs: 25.6, fats: 1, fiber: 1.6, sugar: 0.2 } },
    { name: 'Rolled Oats (Dry)', category: 'Grains', foodType: 'Vegan', nutritionPer100g: { calories: 389, protein: 16.9, carbs: 66.3, fats: 6.9, fiber: 10.6, sugar: 0.9 } },
    { name: 'Poha (Dry)', category: 'Grains', foodType: 'Vegan', nutritionPer100g: { calories: 350, protein: 7.4, carbs: 77, fats: 1.2, fiber: 3.5, sugar: 0.5 } },
    { name: 'Whole Wheat Atta', category: 'Grains', foodType: 'Vegan', nutritionPer100g: { calories: 340, protein: 13.2, carbs: 72, fats: 2.5, fiber: 10.7, sugar: 0.4 } },
    { name: 'Ragi Flour', category: 'Grains', foodType: 'Vegan', nutritionPer100g: { calories: 336, protein: 7.3, carbs: 72, fats: 1.5, fiber: 11.5, sugar: 0.6 } },
    { name: 'Jowar Flour', category: 'Grains', foodType: 'Vegan', nutritionPer100g: { calories: 349, protein: 10, carbs: 72, fats: 3.5, fiber: 6.7, sugar: 2.5 } },
    { name: 'Bajra Flour', category: 'Grains', foodType: 'Vegan', nutritionPer100g: { calories: 361, protein: 11, carbs: 67, fats: 5, fiber: 11, sugar: 1.5 } },
    { name: 'Quinoa (Dry)', category: 'Grains', foodType: 'Vegan', nutritionPer100g: { calories: 368, protein: 14.1, carbs: 64.2, fats: 6.1, fiber: 7, sugar: 4.6 } },
    { name: 'Dalia (Dry)', category: 'Grains', foodType: 'Vegan', nutritionPer100g: { calories: 342, protein: 12, carbs: 72, fats: 1.5, fiber: 10, sugar: 0.5 } },
    { name: 'Makai (Dry Corn)', category: 'Grains', foodType: 'Vegan', nutritionPer100g: { calories: 365, protein: 9.4, carbs: 74, fats: 4.7, fiber: 7.3, sugar: 0.6 } },
    { name: 'Semolina (Suji)', category: 'Grains', foodType: 'Vegan', nutritionPer100g: { calories: 360, protein: 12.7, carbs: 72, fats: 1.1, fiber: 3.9, sugar: 0.3 } },

    // 3. Dairy and alternatives
    { name: 'Paneer (Full Fat)', category: 'Dairy', foodType: 'Vegetarian', nutritionPer100g: { calories: 265, protein: 18, carbs: 1.2, fats: 20.8, fiber: 0, sugar: 1.2 } },
    { name: 'Paneer (Low Fat)', category: 'Dairy', foodType: 'Vegetarian', nutritionPer100g: { calories: 170, protein: 25, carbs: 3, fats: 7, fiber: 0, sugar: 2 } },
    { name: 'Tofu', category: 'Other', foodType: 'Vegan', nutritionPer100g: { calories: 144, protein: 17.3, carbs: 2.8, fats: 8.7, fiber: 2.3, sugar: 0.6 } },
    { name: 'Whole Milk', category: 'Dairy', foodType: 'Vegetarian', nutritionPer100g: { calories: 61, protein: 3.2, carbs: 4.8, fats: 3.3, fiber: 0, sugar: 5.1 } },
    { name: 'Toned Milk', category: 'Dairy', foodType: 'Vegetarian', nutritionPer100g: { calories: 58, protein: 3, carbs: 4.8, fats: 3, fiber: 0, sugar: 5 } },
    { name: 'Skimmed Milk', category: 'Dairy', foodType: 'Vegetarian', nutritionPer100g: { calories: 35, protein: 3.4, carbs: 5, fats: 0.2, fiber: 0, sugar: 5 } },
    { name: 'Plain Curd', category: 'Dairy', foodType: 'Vegetarian', nutritionPer100g: { calories: 61, protein: 3.5, carbs: 4.7, fats: 3.3, fiber: 0, sugar: 4.7 } },
    { name: 'Greek Yogurt', category: 'Dairy', foodType: 'Vegetarian', nutritionPer100g: { calories: 97, protein: 9, carbs: 3.9, fats: 5, fiber: 0, sugar: 3.6 } },
    { name: 'Buttermilk', category: 'Dairy', foodType: 'Vegetarian', nutritionPer100g: { calories: 40, protein: 3.3, carbs: 4.8, fats: 0.9, fiber: 0, sugar: 4.8 } },
    { name: 'Whey Protein Powder', category: 'Dairy', foodType: 'Vegetarian', nutritionPer100g: { calories: 400, protein: 80, carbs: 8, fats: 6, fiber: 0, sugar: 4 } },
    { name: 'Cheddar Cheese', category: 'Dairy', foodType: 'Vegetarian', nutritionPer100g: { calories: 403, protein: 25, carbs: 1.3, fats: 33, fiber: 0, sugar: 0.5 } },

    // 4. Eggs, meat and seafood
    { name: 'Whole Egg', category: 'Eggs', foodType: 'Non-Vegetarian', nutritionPer100g: { calories: 143, protein: 12.6, carbs: 0.7, fats: 9.5, fiber: 0, sugar: 0.4 } },
    { name: 'Egg White', category: 'Eggs', foodType: 'Non-Vegetarian', nutritionPer100g: { calories: 52, protein: 10.9, carbs: 0.7, fats: 0.2, fiber: 0, sugar: 0.7 } },
    { name: 'Egg Yolk', category: 'Eggs', foodType: 'Non-Vegetarian', nutritionPer100g: { calories: 322, protein: 15.9, carbs: 3.6, fats: 26.5, fiber: 0, sugar: 0.6 } },
    { name: 'Chicken Breast (Raw)', category: 'Meat', foodType: 'Non-Vegetarian', nutritionPer100g: { calories: 120, protein: 22.5, carbs: 0, fats: 2.6, fiber: 0, sugar: 0 } },
    { name: 'Chicken Breast (Cooked)', category: 'Meat', foodType: 'Non-Vegetarian', nutritionPer100g: { calories: 165, protein: 31, carbs: 0, fats: 3.6, fiber: 0, sugar: 0 } },
    { name: 'Chicken Thigh (Raw)', category: 'Meat', foodType: 'Non-Vegetarian', nutritionPer100g: { calories: 121, protein: 19.7, carbs: 0, fats: 4.1, fiber: 0, sugar: 0 } },
    { name: 'Chicken Liver', category: 'Meat', foodType: 'Non-Vegetarian', nutritionPer100g: { calories: 119, protein: 16.9, carbs: 0.7, fats: 4.8, fiber: 0, sugar: 0 } },
    { name: 'Mutton (Lean)', category: 'Meat', foodType: 'Non-Vegetarian', nutritionPer100g: { calories: 143, protein: 20, carbs: 0, fats: 7, fiber: 0, sugar: 0 } },
    { name: 'Rohu Fish', category: 'Seafood', foodType: 'Non-Vegetarian', nutritionPer100g: { calories: 97, protein: 17.8, carbs: 0, fats: 2.6, fiber: 0, sugar: 0 } },
    { name: 'Prawns', category: 'Seafood', foodType: 'Non-Vegetarian', nutritionPer100g: { calories: 99, protein: 24, carbs: 0.2, fats: 0.3, fiber: 0, sugar: 0 } },

    // 5. Vegetables
    { name: 'Potato', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 77, protein: 2, carbs: 17.5, fats: 0.1, fiber: 2.2, sugar: 0.8 } },
    { name: 'Sweet Potato', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 86, protein: 1.6, carbs: 20.1, fats: 0.1, fiber: 3, sugar: 4.2 } },
    { name: 'Tomato', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 18, protein: 0.9, carbs: 3.9, fats: 0.2, fiber: 1.2, sugar: 2.6 } },
    { name: 'Onion', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 40, protein: 1.1, carbs: 9.3, fats: 0.1, fiber: 1.7, sugar: 4.2 } },
    { name: 'Cucumber', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 15, protein: 0.7, carbs: 3.6, fats: 0.1, fiber: 0.5, sugar: 1.7 } },
    { name: 'Carrot', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 41, protein: 0.9, carbs: 9.6, fats: 0.2, fiber: 2.8, sugar: 4.7 } },
    { name: 'Beetroot', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 43, protein: 1.6, carbs: 9.6, fats: 0.2, fiber: 2.8, sugar: 6.8 } },
    { name: 'Spinach', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 23, protein: 2.9, carbs: 3.6, fats: 0.4, fiber: 2.2, sugar: 0.4 } },
    { name: 'Cabbage', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 25, protein: 1.3, carbs: 5.8, fats: 0.1, fiber: 2.5, sugar: 3.2 } },
    { name: 'Cauliflower', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 25, protein: 1.9, carbs: 5, fats: 0.3, fiber: 2, sugar: 1.9 } },
    { name: 'Broccoli', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 34, protein: 2.8, carbs: 6.6, fats: 0.4, fiber: 2.6, sugar: 1.7 } },
    { name: 'Green Capsicum', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 20, protein: 0.9, carbs: 4.6, fats: 0.2, fiber: 1.7, sugar: 2.4 } },
    { name: 'Green Peas (Fresh)', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 81, protein: 5.4, carbs: 14.5, fats: 0.4, fiber: 5.1, sugar: 5.7 } },
    { name: 'Bottle Gourd', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 14, protein: 0.6, carbs: 3.4, fats: 0.02, fiber: 0.5, sugar: 1.7 } },
    { name: 'Lady Finger (Okra)', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 33, protein: 1.9, carbs: 7.5, fats: 0.2, fiber: 3.2, sugar: 1.5 } },
    { name: 'Brinjal', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 25, protein: 1, carbs: 5.9, fats: 0.2, fiber: 3, sugar: 3.5 } },
    { name: 'Mushroom', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 22, protein: 3.1, carbs: 3.3, fats: 0.3, fiber: 1, sugar: 2 } },
    { name: 'Pumpkin', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 26, protein: 1, carbs: 6.5, fats: 0.1, fiber: 0.5, sugar: 2.8 } },
    { name: 'Cucumber (Peeled)', category: 'Vegetables', foodType: 'Vegan', nutritionPer100g: { calories: 12, protein: 0.6, carbs: 2.2, fats: 0.2, fiber: 0.7, sugar: 1.4 } },

    // 6. Fruits
    { name: 'Banana', category: 'Fruits', foodType: 'Vegan', nutritionPer100g: { calories: 89, protein: 1.1, carbs: 22.8, fats: 0.3, fiber: 2.6, sugar: 12.2 } },
    { name: 'Apple', category: 'Fruits', foodType: 'Vegan', nutritionPer100g: { calories: 52, protein: 0.3, carbs: 13.8, fats: 0.2, fiber: 2.4, sugar: 10.4 } },
    { name: 'Mango', category: 'Fruits', foodType: 'Vegan', nutritionPer100g: { calories: 60, protein: 0.8, carbs: 15, fats: 0.4, fiber: 1.6, sugar: 13.7 } },
    { name: 'Orange', category: 'Fruits', foodType: 'Vegan', nutritionPer100g: { calories: 47, protein: 0.9, carbs: 11.8, fats: 0.1, fiber: 2.4, sugar: 9.4 } },
    { name: 'Papaya', category: 'Fruits', foodType: 'Vegan', nutritionPer100g: { calories: 43, protein: 0.5, carbs: 10.8, fats: 0.3, fiber: 1.7, sugar: 7.8 } },
    { name: 'Watermelon', category: 'Fruits', foodType: 'Vegan', nutritionPer100g: { calories: 30, protein: 0.6, carbs: 7.6, fats: 0.2, fiber: 0.4, sugar: 6.2 } },
    { name: 'Guava', category: 'Fruits', foodType: 'Vegan', nutritionPer100g: { calories: 68, protein: 2.6, carbs: 14.3, fats: 1, fiber: 5.4, sugar: 8.9 } },
    { name: 'Pomegranate', category: 'Fruits', foodType: 'Vegan', nutritionPer100g: { calories: 83, protein: 1.7, carbs: 18.7, fats: 1.2, fiber: 4, sugar: 13.7 } },
    { name: 'Grapes', category: 'Fruits', foodType: 'Vegan', nutritionPer100g: { calories: 69, protein: 0.7, carbs: 18.1, fats: 0.2, fiber: 0.9, sugar: 15.5 } },
    { name: 'Pineapple', category: 'Fruits', foodType: 'Vegan', nutritionPer100g: { calories: 50, protein: 0.5, carbs: 13.1, fats: 0.1, fiber: 1.4, sugar: 9.9 } },
    { name: 'Watermelon (Yellow)', category: 'Fruits', foodType: 'Vegan', nutritionPer100g: { calories: 30, protein: 0.6, carbs: 7.6, fats: 0.2, fiber: 0.4, sugar: 6.2 } },
    { name: 'Dates (Fresh)', category: 'Fruits', foodType: 'Vegan', nutritionPer100g: { calories: 142, protein: 1.8, carbs: 37.5, fats: 0.2, fiber: 3.5, sugar: 32 } },

    // 7. Nuts and seeds
    { name: 'Almonds', category: 'Nuts', foodType: 'Vegan', nutritionPer100g: { calories: 579, protein: 21.2, carbs: 21.6, fats: 49.9, fiber: 12.5, sugar: 4.4 } },
    { name: 'Peanuts', category: 'Nuts', foodType: 'Vegan', nutritionPer100g: { calories: 567, protein: 25.8, carbs: 16.1, fats: 49.2, fiber: 8.5, sugar: 4.7 } },
    { name: 'Cashews', category: 'Nuts', foodType: 'Vegan', nutritionPer100g: { calories: 553, protein: 18.2, carbs: 30.2, fats: 43.9, fiber: 3.3, sugar: 5.9 } },
    { name: 'Walnuts', category: 'Nuts', foodType: 'Vegan', nutritionPer100g: { calories: 654, protein: 15.2, carbs: 13.7, fats: 65.2, fiber: 6.7, sugar: 2.6 } },
    { name: 'Pistachios', category: 'Nuts', foodType: 'Vegan', nutritionPer100g: { calories: 562, protein: 20.2, carbs: 27.2, fats: 45.3, fiber: 10.6, sugar: 7.7 } },
    { name: 'Chia Seeds', category: 'Seeds', foodType: 'Vegan', nutritionPer100g: { calories: 486, protein: 16.5, carbs: 42.1, fats: 30.7, fiber: 34.4, sugar: 0 } },
    { name: 'Flax Seeds', category: 'Seeds', foodType: 'Vegan', nutritionPer100g: { calories: 534, protein: 18.3, carbs: 28.9, fats: 42.2, fiber: 27.3, sugar: 1.6 } },
    { name: 'Pumpkin Seeds', category: 'Seeds', foodType: 'Vegan', nutritionPer100g: { calories: 559, protein: 30.2, carbs: 10.7, fats: 49.1, fiber: 6, sugar: 1.4 } },
    { name: 'Sunflower Seeds', category: 'Seeds', foodType: 'Vegan', nutritionPer100g: { calories: 584, protein: 20.8, carbs: 20, fats: 51.5, fiber: 8.6, sugar: 2.6 } },
    { name: 'Sesame Seeds', category: 'Seeds', foodType: 'Vegan', nutritionPer100g: { calories: 573, protein: 17.7, carbs: 23.4, fats: 49.7, fiber: 11.8, sugar: 0.3 } },

    // 8. Oils and other ingredients
    { name: 'Ghee', category: 'Dairy', foodType: 'Vegetarian', nutritionPer100g: { calories: 900, protein: 0, carbs: 0, fats: 100, fiber: 0, sugar: 0 } },
    { name: 'Butter', category: 'Dairy', foodType: 'Vegetarian', nutritionPer100g: { calories: 717, protein: 0.9, carbs: 0.1, fats: 81.1, fiber: 0, sugar: 0.1 } },
    { name: 'Coconut Oil', category: 'Other', foodType: 'Vegan', nutritionPer100g: { calories: 892, protein: 0, carbs: 0, fats: 100, fiber: 0, sugar: 0 } },
    { name: 'Olive Oil', category: 'Other', foodType: 'Vegan', nutritionPer100g: { calories: 884, protein: 0, carbs: 0, fats: 100, fiber: 0, sugar: 0 } },
    { name: 'Mustard Oil', category: 'Other', foodType: 'Vegan', nutritionPer100g: { calories: 884, protein: 0, carbs: 0, fats: 100, fiber: 0, sugar: 0 } },
    { name: 'Jaggery', category: 'Other', foodType: 'Vegan', nutritionPer100g: { calories: 383, protein: 0.4, carbs: 98, fats: 0.1, fiber: 0, sugar: 98 } },
    { name: 'White Sugar', category: 'Other', foodType: 'Vegan', nutritionPer100g: { calories: 387, protein: 0, carbs: 100, fats: 0, fiber: 0, sugar: 100 } },
    { name: 'Honey', category: 'Other', foodType: 'Vegetarian', nutritionPer100g: { calories: 304, protein: 0.3, carbs: 82.4, fats: 0, fiber: 0.2, sugar: 82.1 } },
    { name: 'Peanut Butter', category: 'Nuts', foodType: 'Vegan', nutritionPer100g: { calories: 588, protein: 25, carbs: 20, fats: 50, fiber: 6, sugar: 9 } },
    { name: 'Dark Chocolate', category: 'Other', foodType: 'Vegetarian', nutritionPer100g: { calories: 598, protein: 7.8, carbs: 45.9, fats: 42.6, fiber: 10.9, sugar: 24 } }
];


import mongoose from 'mongoose';
import FoodItem from '../models/FoodItem.js';
// import foodItems from './foodItems.js';

const seedFoodItems = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        for (const item of FoodItemslst) {
            await FoodItem.findOneAndUpdate(
                { name: item.name },
                { $set: item },
                {
                    upsert: true,
                    new: true,
                    runValidators: true
                }
            );
        }

        console.log(`${foodItems.length} food items seeded successfully.`);
    } catch (error) {
        console.error('Food seeding failed:', error);
    } finally {
        await mongoose.disconnect();
    }
};

export { seedFoodItems };

