import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmr, setBmr] = useState(null);
  const [goal, setGoal] = useState("");
  const [proteinGoal, setProteinGoal] = useState("");
  const [selectedDiet, setSelectedDiet] = useState(null);

  const calculateBMR = () => {
    if (age && height && weight) {
      const calculatedBmr = 10 * weight + 6.25 * height - 5 * age + 5;
      setBmr(calculatedBmr);
    }
  };

  const getDietOptions = (goal) => {
    const dietPlans = {
      gain: [{
        name: "Weight Gain Diet",
        calories: 2800,
        meals: [
          { food: "Oats with Milk & Nuts", quantity: "60g oats, 250ml milk, 15g almonds", protein: "15g", carbs: "55g", fats: "12g" },
          { food: "Paneer Curry with Roti", quantity: "120g paneer, 2 rotis", protein: "25g", carbs: "65g", fats: "18g" },
          { food: "Rajma Rice & Curd", quantity: "1.5 cup rajma, 1.5 bowl rice, 100ml curd", protein: "20g", carbs: "90g", fats: "6g" },
        ],
      }],
      maintain: [{
        name: "Balanced Diet",
        calories: 2000,
        meals: [
          { food: "Oats with Fruits", quantity: "50g oats, 1 banana, 250ml milk", protein: "12g", carbs: "50g", fats: "7g" },
          { food: "Dal, Roti & Salad", quantity: "1 cup dal, 2 rotis, salad", protein: "18g", carbs: "55g", fats: "10g" },
          { food: "Khichdi & Curd", quantity: "1 bowl khichdi, 100ml curd", protein: "14g", carbs: "60g", fats: "8g" },
        ],
      }],
      lose: [{
        name: "Weight Loss Diet",
        calories: 1500,
        meals: [
          { food: "Sprouts & Green Tea", quantity: "60g sprouts, 1 cup green tea", protein: "12g", carbs: "22g", fats: "3g" },
          { food: "Brown Rice & Dal", quantity: "1 bowl brown rice, 1 cup dal", protein: "18g", carbs: "60g", fats: "9g" },
          { food: "Soup & Salad", quantity: "1 bowl clear soup, cucumber salad", protein: "10g", carbs: "35g", fats: "5g" },
        ],
      }],
      protein: [{
        name: "High Protein Workout Diet",
        calories: 2200,
        meals: [
          { food: "Protein Shake", quantity: "40g whey, 250ml milk", protein: "30g", carbs: "15g", fats: "5g" },
          { food: "Chickpea Salad", quantity: "1 cup chickpeas, cucumber, tomato", protein: "22g", carbs: "40g", fats: "6g" },
          { food: "Tofu Stir-fry", quantity: "150g tofu, mixed veggies", protein: "28g", carbs: "35g", fats: "10g" },
        ],
      }],
    };
    return dietPlans[goal];
  };

  return (
    <div className="container">
      <h2>BMR Calculator & Diet Plan</h2>
      <input type="number" placeholder="Enter age" value={age} onChange={(e) => setAge(e.target.value)} />
      <input type="number" placeholder="Enter height (cm)" value={height} onChange={(e) => setHeight(e.target.value)} />
      <input type="number" placeholder="Enter weight (kg)" value={weight} onChange={(e) => setWeight(e.target.value)} />
      <button onClick={calculateBMR}>Calculate BMR</button>

      {bmr && (
        <div className="result">
          <h3>Your BMR: {bmr} kcal/day</h3>
          <h4>Select Your Goal:</h4>
          <button onClick={() => setGoal("gain")}>Weight Gain</button>
          <button onClick={() => setGoal("maintain")}>Maintain Weight</button>
          <button onClick={() => setGoal("lose")}>Weight Loss</button>
          <button onClick={() => setGoal("protein")}>High Protein (Workout)</button>
        </div>
      )}

      {goal && (
        <div className="protein-goal">
          {goal === "protein" && (
            <input
              type="number"
              placeholder="Set your daily protein goal (g)"
              value={proteinGoal}
              onChange={(e) => setProteinGoal(e.target.value)}
            />
          )}
          <button onClick={() => setSelectedDiet(getDietOptions(goal)[0])}>Show Diet Plan</button>
        </div>
      )}

      {selectedDiet && (
        <div className="diet-plan">
          <h3>{selectedDiet.name}</h3>
          <p>Total Calories: {selectedDiet.calories} kcal</p>
          <h4>Meal Plan:</h4>
          <ul>
            {selectedDiet.meals.map((meal, index) => (
              <li key={index}>
                <strong>{meal.food}:</strong> {meal.quantity} <br />
                Protein: {meal.protein}, Carbs: {meal.carbs}, Fats: {meal.fats}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default App;


