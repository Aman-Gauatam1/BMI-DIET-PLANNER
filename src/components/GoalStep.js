import React from "react";
import { GOALS } from "../data/dietPlans";

const GoalStep = ({ goal, recommended, tdee, proteinGoal, onGoalChange, onProteinChange, onBack, onNext }) => (
  <section className="step" aria-labelledby="goal-title">
    <div className="step__head">
      <h2 id="goal-title" className="step__title">What is your goal?</h2>
      <p className="step__lead">Pick one. We have marked the goal that best fits your BMI.</p>
    </div>

    <fieldset className="choice-group">
      <legend className="sr-only">Goal</legend>
      <div className="goal-grid">
        {GOALS.map((item) => (
          <label key={item.id} className="tile tile--goal">
            <input
              type="radio"
              name="goal"
              value={item.id}
              checked={goal === item.id}
              onChange={() => onGoalChange(item.id)}
            />
            <span className="tile__body">
              <span className="tile__row">
                <span className="tile__title">{item.title}</span>
                {recommended === item.id && <span className="pill">Recommended</span>}
              </span>
              <span className="tile__hint">{item.description}</span>
              <span className="tile__kcal">{Math.round(tdee + item.calorieAdjust)} kcal / day</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>

    {goal === "protein" && (
      <div className="field field--inline">
        <label htmlFor="protein-goal" className="field__label">Daily protein goal</label>
        <div className="field__control">
          <input
            id="protein-goal"
            type="number"
            min={30}
            max={300}
            value={proteinGoal}
            onChange={(e) => onProteinChange(e.target.value)}
          />
          <span className="field__unit">g</span>
        </div>
        <p className="field__help">Suggested: about 1.6 g per kg of body weight.</p>
      </div>
    )}

    <div className="step__actions">
      <button type="button" className="btn btn--ghost" onClick={onBack}>Back</button>
      <button type="button" className="btn btn--primary" onClick={onNext} disabled={!goal}>
        Show my diet plan
      </button>
    </div>
  </section>
);

export default GoalStep;
