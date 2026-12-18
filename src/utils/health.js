export const ACTIVITY_LEVELS = [
  { id: "sedentary", label: "Sedentary", hint: "Little or no exercise", factor: 1.2 },
  { id: "light", label: "Lightly active", hint: "1-3 days / week", factor: 1.375 },
  { id: "moderate", label: "Moderately active", hint: "3-5 days / week", factor: 1.55 },
  { id: "very", label: "Very active", hint: "6-7 days / week", factor: 1.725 },
];

export const BMI_RANGES = [
  { id: "under", label: "Underweight", min: 0, max: 18.5 },
  { id: "normal", label: "Healthy", min: 18.5, max: 25 },
  { id: "over", label: "Overweight", min: 25, max: 30 },
  { id: "obese", label: "Obese", min: 30, max: 40 },
];

export function calculateBMI(weightKg, heightCm) {
  const meters = heightCm / 100;
  return weightKg / (meters * meters);
}

export function getBMICategory(bmi) {
  return BMI_RANGES.find((range) => bmi < range.max) || BMI_RANGES[BMI_RANGES.length - 1];
}

// Mifflin-St Jeor equation
export function calculateBMR({ age, heightCm, weightKg, sex }) {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return sex === "female" ? base - 161 : base + 5;
}

export function calculateTDEE(bmr, activityId) {
  const level = ACTIVITY_LEVELS.find((a) => a.id === activityId) || ACTIVITY_LEVELS[0];
  return bmr * level.factor;
}

export function recommendGoal(bmiCategoryId) {
  if (bmiCategoryId === "under") return "gain";
  if (bmiCategoryId === "normal") return "maintain";
  return "lose";
}

export function healthyWeightRange(heightCm) {
  const meters = heightCm / 100;
  return {
    min: Math.round(18.5 * meters * meters),
    max: Math.round(24.9 * meters * meters),
  };
}

export function validateDetails({ age, heightCm, weightKg }) {
  const errors = {};
  if (!age || age < 10 || age > 100) errors.age = "Enter an age between 10 and 100.";
  if (!heightCm || heightCm < 100 || heightCm > 250) errors.height = "Enter a height between 100 and 250 cm.";
  if (!weightKg || weightKg < 25 || weightKg > 300) errors.weight = "Enter a weight between 25 and 300 kg.";
  return errors;
}
