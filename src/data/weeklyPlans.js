import { DIET_PLANS } from "./dietPlans";

export const WEEK_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const ALTERNATES = {
  gain: {
    Breakfast: [
      { food: "Aloo Paratha & Curd", quantity: "2 parathas, 100ml curd", protein: 14, carbs: 70, fats: 16 },
      { food: "Peanut Butter Banana Smoothie", quantity: "300ml milk, 1 banana, 25g peanut butter", protein: 18, carbs: 50, fats: 16 },
      { food: "Egg Bhurji & Toast", quantity: "3 eggs, 2 slices bread", protein: 22, carbs: 30, fats: 18 },
    ],
    Lunch: [
      { food: "Chicken Curry & Rice", quantity: "150g chicken, 1.5 bowl rice", protein: 35, carbs: 75, fats: 14 },
      { food: "Chole Bhature (light)", quantity: "1 cup chole, 2 bhature", protein: 18, carbs: 80, fats: 22 },
      { food: "Veg Pulao & Raita", quantity: "1.5 bowl pulao, 150ml raita", protein: 14, carbs: 85, fats: 12 },
    ],
    Snack: [
      { food: "Mixed Nuts & Dates", quantity: "30g nuts, 4 dates", protein: 7, carbs: 35, fats: 15 },
      { food: "Paneer Sandwich", quantity: "2 slices bread, 60g paneer", protein: 16, carbs: 32, fats: 12 },
      { food: "Mango Lassi", quantity: "300ml lassi", protein: 9, carbs: 45, fats: 8 },
    ],
    Dinner: [
      { food: "Egg Curry & Roti", quantity: "3 eggs, 3 rotis", protein: 24, carbs: 60, fats: 18 },
      { food: "Paneer Bhurji & Paratha", quantity: "100g paneer, 2 parathas", protein: 24, carbs: 55, fats: 22 },
      { food: "Dal Makhani & Jeera Rice", quantity: "1 cup dal, 1.5 bowl rice", protein: 18, carbs: 85, fats: 14 },
    ],
  },
  maintain: {
    Breakfast: [
      { food: "Vegetable Poha", quantity: "1.5 cup poha, peanuts", protein: 8, carbs: 55, fats: 9 },
      { food: "Idli Sambar", quantity: "3 idlis, 1 cup sambar", protein: 11, carbs: 58, fats: 4 },
      { food: "Besan Chilla", quantity: "2 chillas, mint chutney", protein: 14, carbs: 35, fats: 9 },
    ],
    Lunch: [
      { food: "Rajma Rice", quantity: "1 cup rajma, 1 bowl rice", protein: 16, carbs: 65, fats: 7 },
      { food: "Veg Thali", quantity: "1 sabzi, 1 dal, 2 rotis", protein: 17, carbs: 62, fats: 11 },
      { food: "Curd Rice & Sabzi", quantity: "1 bowl curd rice, 1 cup sabzi", protein: 12, carbs: 60, fats: 9 },
    ],
    Snack: [
      { food: "Fruit Bowl", quantity: "1 apple, 1 orange", protein: 2, carbs: 35, fats: 0 },
      { food: "Makhana", quantity: "30g roasted makhana", protein: 5, carbs: 22, fats: 2 },
      { food: "Sprouts Chaat", quantity: "1 cup sprouts", protein: 9, carbs: 20, fats: 2 },
    ],
    Dinner: [
      { food: "Paneer Sabzi & Roti", quantity: "80g paneer, 2 rotis", protein: 18, carbs: 45, fats: 14 },
      { food: "Vegetable Upma", quantity: "1.5 bowl upma", protein: 8, carbs: 50, fats: 9 },
      { food: "Moong Dal & Rice", quantity: "1 cup dal, 1 bowl rice", protein: 15, carbs: 60, fats: 5 },
    ],
  },
  lose: {
    Breakfast: [
      { food: "Moong Dal Chilla", quantity: "2 chillas, chutney", protein: 14, carbs: 26, fats: 4 },
      { food: "Vegetable Oats Upma", quantity: "40g oats, veggies", protein: 7, carbs: 28, fats: 4 },
      { food: "Boiled Eggs & Fruit", quantity: "2 eggs, 1 orange", protein: 13, carbs: 15, fats: 10 },
    ],
    Lunch: [
      { food: "Grilled Paneer Salad", quantity: "80g paneer, mixed greens", protein: 16, carbs: 12, fats: 14 },
      { food: "Millet Roti & Sabzi", quantity: "2 jowar rotis, 1 cup sabzi", protein: 10, carbs: 45, fats: 6 },
      { food: "Quinoa Khichdi", quantity: "1 bowl quinoa khichdi", protein: 12, carbs: 40, fats: 6 },
    ],
    Snack: [
      { food: "Cucumber & Hummus", quantity: "1 cucumber, 40g hummus", protein: 4, carbs: 12, fats: 6 },
      { food: "Buttermilk & Makhana", quantity: "200ml buttermilk, 20g makhana", protein: 6, carbs: 18, fats: 2 },
      { food: "Papaya Bowl", quantity: "1 cup papaya", protein: 1, carbs: 15, fats: 0 },
    ],
    Dinner: [
      { food: "Tandoori Chicken & Salad", quantity: "120g chicken, salad", protein: 28, carbs: 8, fats: 8 },
      { food: "Palak Paneer & 1 Roti", quantity: "1 cup palak paneer, 1 roti", protein: 15, carbs: 22, fats: 12 },
      { food: "Lauki Dal & Salad", quantity: "1 cup dal, salad", protein: 11, carbs: 25, fats: 4 },
    ],
  },
  protein: {
    Breakfast: [
      { food: "Egg White Omelette & Toast", quantity: "5 egg whites, 2 toast", protein: 26, carbs: 28, fats: 3 },
      { food: "Greek Yogurt & Muesli", quantity: "200g yogurt, 40g muesli", protein: 22, carbs: 35, fats: 6 },
      { food: "Paneer Paratha", quantity: "2 parathas, 80g paneer", protein: 22, carbs: 50, fats: 16 },
    ],
    Lunch: [
      { food: "Chicken Breast & Rice", quantity: "150g chicken, 1 bowl rice", protein: 40, carbs: 50, fats: 6 },
      { food: "Soya Chunk Pulao", quantity: "50g soya, 1 bowl rice", protein: 28, carbs: 55, fats: 5 },
      { food: "Fish Curry & Rice", quantity: "150g fish, 1 bowl rice", protein: 32, carbs: 50, fats: 10 },
    ],
    Snack: [
      { food: "Boiled Eggs", quantity: "3 eggs", protein: 18, carbs: 2, fats: 15 },
      { food: "Roasted Chana & Milk", quantity: "40g chana, 250ml milk", protein: 16, carbs: 35, fats: 8 },
      { food: "Protein Bar", quantity: "1 bar (60g)", protein: 20, carbs: 22, fats: 7 },
    ],
    Dinner: [
      { food: "Tofu Stir Fry & Roti", quantity: "150g tofu, 2 rotis", protein: 26, carbs: 40, fats: 12 },
      { food: "Chicken Tikka & Salad", quantity: "150g chicken, salad", protein: 36, carbs: 8, fats: 10 },
      { food: "Dal & Paneer Bowl", quantity: "1 cup dal, 80g paneer", protein: 28, carbs: 30, fats: 14 },
    ],
  },
};

export function buildWeeklyPlan(goalId) {
  const base = DIET_PLANS[goalId] || DIET_PLANS.maintain;
  const options = ALTERNATES[goalId] || ALTERNATES.maintain;

  return WEEK_DAYS.map((day, dayIndex) => ({
    day,
    meals: base.meals.map((meal, slotIndex) => {
      const pool = [meal, ...options[meal.time].map((alt) => ({ ...alt, time: meal.time }))];
      // Offset each slot so the same day doesn't repeat one "column" of options.
      return pool[(dayIndex + slotIndex) % pool.length];
    }),
  }));
}
