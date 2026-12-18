import React, { useMemo, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Stepper from "./components/Stepper";
import DetailsStep from "./components/DetailsStep";
import ResultsStep from "./components/ResultsStep";
import GoalStep from "./components/GoalStep";
import PlanStep from "./components/PlanStep";
import About from "./components/About";
import { DIET_PLANS, GOALS } from "./data/dietPlans";
import {
  calculateBMI,
  calculateBMR,
  calculateTDEE,
  getBMICategory,
  healthyWeightRange,
  recommendGoal,
  validateDetails,
} from "./utils/health";

const INITIAL_DETAILS = { sex: "male", age: "", height: "", weight: "", activity: "light" };

const App = () => {
  const [view, setView] = useState("planner");
  const [step, setStep] = useState(0);
  const [maxReached, setMaxReached] = useState(0);
  const [details, setDetails] = useState(INITIAL_DETAILS);
  const [errors, setErrors] = useState({});
  const [goal, setGoal] = useState("");
  const [proteinGoal, setProteinGoal] = useState("");

  const results = useMemo(() => {
    const age = Number(details.age);
    const heightCm = Number(details.height);
    const weightKg = Number(details.weight);
    if (Object.keys(validateDetails({ age, heightCm, weightKg })).length) return null;
    const bmi = calculateBMI(weightKg, heightCm);
    const bmr = calculateBMR({ age, heightCm, weightKg, sex: details.sex });
    const category = getBMICategory(bmi);
    return {
      bmi,
      bmr,
      category,
      tdee: calculateTDEE(bmr, details.activity),
      healthyRange: healthyWeightRange(heightCm),
      recommended: recommendGoal(category.id),
    };
  }, [details]);

  const goTo = (next) => {
    setStep(next);
    setMaxReached((prev) => Math.max(prev, next));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDetailsChange = (next) => {
    setDetails(next);
    if (Object.keys(errors).length) setErrors({});
    // Results depend on details, so later steps must be revisited.
    setMaxReached(0);
  };

  const handleDetailsSubmit = () => {
    const found = validateDetails({
      age: Number(details.age),
      heightCm: Number(details.height),
      weightKg: Number(details.weight),
    });
    setErrors(found);
    if (Object.keys(found).length) return;
    if (!goal && results) setGoal(results.recommended);
    if (!proteinGoal) setProteinGoal(String(Math.round(Number(details.weight) * 1.6)));
    goTo(1);
  };

  const restart = () => {
    setDetails(INITIAL_DETAILS);
    setGoal("");
    setProteinGoal("");
    setErrors({});
    setMaxReached(0);
    setStep(0);
  };

  const selectedGoal = GOALS.find((g) => g.id === goal);

  return (
    <div className="app">
      <Header view={view} onNavigate={setView} />

      <main className="main">
        {view === "about" ? (
          <div className="panel">
            <About onStart={() => setView("planner")} />
          </div>
        ) : (
          <>
            <div className="intro no-print">
              <h1 className="intro__title text-balance">BMI & Diet Planner</h1>
              <p className="intro__lead">Find your BMI, understand your calorie needs and get a simple Indian meal plan in four steps.</p>
            </div>

            <Stepper current={step} maxReached={maxReached} onSelect={goTo} />

            <div className="panel">
              {step === 0 && (
                <DetailsStep details={details} onChange={handleDetailsChange} errors={errors} onSubmit={handleDetailsSubmit} />
              )}
              {step === 1 && results && (
                <ResultsStep results={results} onBack={() => goTo(0)} onNext={() => goTo(2)} />
              )}
              {step === 2 && results && (
                <GoalStep
                  goal={goal}
                  recommended={results.recommended}
                  tdee={results.tdee}
                  proteinGoal={proteinGoal}
                  onGoalChange={setGoal}
                  onProteinChange={setProteinGoal}
                  onBack={() => goTo(1)}
                  onNext={() => goTo(3)}
                />
              )}
              {step === 3 && results && selectedGoal && (
                <PlanStep
                  key={goal}
                  plan={DIET_PLANS[goal]}
                  targetCalories={results.tdee + selectedGoal.calorieAdjust}
                  proteinGoal={goal === "protein" ? proteinGoal : ""}
                  onBack={() => goTo(2)}
                  onRestart={restart}
                />
              )}
            </div>
          </>
        )}
      </main>

      <footer className="footer no-print">
        <p>For educational use only. Consult a professional before changing your diet.</p>
      </footer>
    </div>
  );
};

export default App;
