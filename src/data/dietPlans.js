export const GOALS = [
  {
    id: "lose",
    title: "Weight Loss",
    description: "A gentle 500 kcal daily deficit with filling, fibre-rich meals.",
    calorieAdjust: -500,
  },
  {
    id: "maintain",
    title: "Maintain Weight",
    description: "Balanced meals that match the energy you burn each day.",
    calorieAdjust: 0,
  },
  {
    id: "gain",
    title: "Weight Gain",
    description: "A 400 kcal surplus from wholesome, calorie-dense foods.",
    calorieAdjust: 400,
  },
  {
    id: "protein",
    title: "High Protein",
    description: "For workouts and muscle recovery, with a custom protein target.",
    calorieAdjust: 200,
  },
];

export const DIET_PLANS = {
  gain: {
    name: "Weight Gain Diet",
    meals: [
      { time: "Breakfast", food: "Oats with Milk & Nuts", quantity: "60g oats, 250ml milk, 15g almonds", protein: 15, carbs: 55, fats: 12 },
      { time: "Lunch", food: "Paneer Curry with Roti", quantity: "120g paneer, 2 rotis", protein: 25, carbs: 65, fats: 18 },
      { time: "Snack", food: "Banana Peanut Butter Toast", quantity: "2 slices bread, 1 banana, 20g peanut butter", protein: 10, carbs: 60, fats: 10 },
      { time: "Dinner", food: "Rajma Rice & Curd", quantity: "1.5 cup rajma, 1.5 bowl rice, 100ml curd", protein: 20, carbs: 90, fats: 6 },
    ],
  },
  maintain: {
    name: "Balanced Diet",
    meals: [
      { time: "Breakfast", food: "Oats with Fruits", quantity: "50g oats, 1 banana, 250ml milk", protein: 12, carbs: 50, fats: 7 },
      { time: "Lunch", food: "Dal, Roti & Salad", quantity: "1 cup dal, 2 rotis, salad", protein: 18, carbs: 55, fats: 10 },
      { time: "Snack", food: "Roasted Chana & Buttermilk", quantity: "30g roasted chana, 200ml buttermilk", protein: 9, carbs: 20, fats: 3 },
      { time: "Dinner", food: "Khichdi & Curd", quantity: "1 bowl khichdi, 100ml curd", protein: 14, carbs: 60, fats: 8 },
    ],
  },
  lose: {
    name: "Weight Loss Diet",
    meals: [
      { time: "Breakfast", food: "Sprouts & Green Tea", quantity: "60g sprouts, 1 cup green tea", protein: 12, carbs: 22, fats: 3 },
      { time: "Lunch", food: "Brown Rice & Dal", quantity: "1 bowl brown rice, 1 cup dal", protein: 18, carbs: 60, fats: 9 },
      { time: "Snack", food: "Apple & Greek Yogurt", quantity: "1 apple, 100g greek yogurt", protein: 10, carbs: 25, fats: 2 },
      { time: "Dinner", food: "Soup & Salad", quantity: "1 bowl clear soup, cucumber salad", protein: 10, carbs: 35, fats: 5 },
    ],
  },
  protein: {
    name: "High Protein Workout Diet",
    meals: [
      { time: "Breakfast", food: "Protein Shake", quantity: "40g whey, 250ml milk", protein: 30, carbs: 15, fats: 5 },
      { time: "Lunch", food: "Chickpea Salad", quantity: "1 cup chickpeas, cucumber, tomato", protein: 22, carbs: 40, fats: 6 },
      { time: "Snack", food: "Paneer Tikka", quantity: "100g paneer, peppers, onion", protein: 18, carbs: 8, fats: 15 },
      { time: "Dinner", food: "Tofu Stir-fry", quantity: "150g tofu, mixed veggies", protein: 28, carbs: 35, fats: 10 },
    ],
  },
};

export function mealCalories(meal) {
  return meal.protein * 4 + meal.carbs * 4 + meal.fats * 9;
}

export function planTotals(meals) {
  return meals.reduce(
    (totals, meal) => ({
      protein: totals.protein + meal.protein,
      carbs: totals.carbs + meal.carbs,
      fats: totals.fats + meal.fats,
      calories: totals.calories + mealCalories(meal),
    }),
    { protein: 0, carbs: 0, fats: 0, calories: 0 }
  );
}
