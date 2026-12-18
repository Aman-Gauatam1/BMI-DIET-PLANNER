import React, { useState } from "react";
import { mealCalories, planTotals } from "../data/dietPlans";

const MacroBar = ({ label, value, unit = "g", target, tone }) => {
  const percent = target ? Math.min((value / target) * 100, 100) : 100;
  return (
    <div className="macro">
      <div className="macro__row">
        <span className="macro__label">{label}</span>
        <span className="macro__value">
          {value}{unit}
          {target ? <span className="macro__target"> / {target}{unit}</span> : null}
        </span>
      </div>
      <div className="macro__track">
        <span className={`macro__fill macro__fill--${tone}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

const PlanStep = ({ plan, targetCalories, proteinGoal, onBack, onRestart, onOpenWeekly, onOpenProgress }) => {
  const [eaten, setEaten] = useState({});
  const totals = planTotals(plan.meals);
  const eatenCount = Object.values(eaten).filter(Boolean).length;
  const proteinTarget = Number(proteinGoal) || null;

  return (
    <section className="step" aria-labelledby="plan-title">
      <div className="step__head step__head--row">
        <div>
          <p className="eyebrow">Your plan</p>
          <h2 id="plan-title" className="step__title">{plan.name}</h2>
          <p className="step__lead">Target about {Math.round(targetCalories)} kcal per day. Tick meals off as you go.</p>
        </div>
        <button type="button" className="btn btn--ghost btn--small no-print" onClick={() => window.print()}>
          Print plan
        </button>
      </div>

      <div className="plan-layout">
        <ol className="meal-list">
          {plan.meals.map((meal) => {
            const done = Boolean(eaten[meal.time]);
            return (
              <li key={meal.time} className={`meal ${done ? "meal--done" : ""}`}>
                <label className="meal__check">
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => setEaten((prev) => ({ ...prev, [meal.time]: !prev[meal.time] }))}
                  />
                  <span className="sr-only">Mark {meal.time} as eaten</span>
                </label>
                <div className="meal__body">
                  <p className="meal__time">{meal.time}</p>
                  <h3 className="meal__food">{meal.food}</h3>
                  <p className="meal__qty">{meal.quantity}</p>
                  <ul className="meal__macros" aria-label="Macros">
                    <li>P {meal.protein}g</li>
                    <li>C {meal.carbs}g</li>
                    <li>F {meal.fats}g</li>
                  </ul>
                </div>
                <p className="meal__kcal">{mealCalories(meal)}<span>kcal</span></p>
              </li>
            );
          })}
        </ol>

        <aside className="summary" aria-label="Daily summary">
          <p className="eyebrow">Daily summary</p>
          <p className="summary__kcal">{totals.calories}<span> kcal from meals</span></p>
          <p className="summary__progress">{eatenCount} of {plan.meals.length} meals eaten</p>
          <MacroBar label="Protein" value={totals.protein} target={proteinTarget} tone="protein" />
          <MacroBar label="Carbs" value={totals.carbs} tone="carbs" />
          <MacroBar label="Fats" value={totals.fats} tone="fats" />
          <p className="summary__tip">
            Meal calories are a base. Add a glass of milk, fruit or a handful of nuts to reach your daily target.
          </p>
        </aside>
      </div>

      <div className="next-links no-print">
        <button type="button" className="next-link" onClick={onOpenWeekly}>
          <span className="next-link__title">See the full week</span>
          <span className="next-link__text">7 days of rotating meals for this goal</span>
        </button>
        <button type="button" className="next-link" onClick={onOpenProgress}>
          <span className="next-link__title">Start tracking progress</span>
          <span className="next-link__text">Log today&apos;s weight and watch your trend</span>
        </button>
      </div>

      <div className="step__actions no-print">
        <button type="button" className="btn btn--ghost" onClick={onBack}>Change goal</button>
        <button type="button" className="btn btn--primary" onClick={onRestart}>Start over</button>
      </div>
    </section>
  );
};

export default PlanStep;
