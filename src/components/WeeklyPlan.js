import React, { useMemo, useState } from "react";
import { GOALS, mealCalories, planTotals } from "../data/dietPlans";
import { buildWeeklyPlan } from "../data/weeklyPlans";

const todayIndex = () => (new Date().getDay() + 6) % 7;

const WeeklyPlan = ({ goal, targetCalories, onGoalChange, onOpenPlanner }) => {
  const [activeDay, setActiveDay] = useState(todayIndex);
  const week = useMemo(() => buildWeeklyPlan(goal), [goal]);
  const day = week[activeDay];
  const totals = planTotals(day.meals);

  return (
    <section className="step" aria-labelledby="weekly-title">
      <div className="step__head step__head--row">
        <div>
          <p className="eyebrow">7-day plan</p>
          <h2 id="weekly-title" className="step__title">Your weekly meals</h2>
          <p className="step__lead">
            {targetCalories
              ? `Meals rotate daily around your ${Math.round(targetCalories)} kcal target.`
              : "Showing a general plan. Complete the planner for a personalised calorie target."}
          </p>
        </div>
        <button type="button" className="btn btn--ghost btn--small no-print" onClick={() => window.print()}>
          Print week
        </button>
      </div>

      <div className="field field--inline no-print">
        <label htmlFor="weekly-goal" className="field__label">Goal</label>
        <select id="weekly-goal" className="select" value={goal} onChange={(e) => onGoalChange(e.target.value)}>
          {GOALS.map((g) => (
            <option key={g.id} value={g.id}>{g.title}</option>
          ))}
        </select>
      </div>

      <div className="day-tabs no-print" role="tablist" aria-label="Day of week">
        {week.map((d, i) => (
          <button
            key={d.day}
            type="button"
            role="tab"
            id={`tab-${d.day}`}
            aria-selected={i === activeDay}
            aria-controls="day-panel"
            className="day-tab"
            onClick={() => setActiveDay(i)}
          >
            <span className="day-tab__short">{d.day.slice(0, 3)}</span>
            <span className="day-tab__kcal">{planTotals(d.meals).calories}</span>
            {i === todayIndex() && <span className="sr-only"> (today)</span>}
          </button>
        ))}
      </div>

      <div id="day-panel" role="tabpanel" aria-labelledby={`tab-${day.day}`} className="plan-layout">
        <ol className="meal-list">
          {day.meals.map((meal) => (
            <li key={meal.time} className="meal meal--compact">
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
          ))}
        </ol>

        <aside className="summary" aria-label={`${day.day} summary`}>
          <p className="eyebrow">{day.day}</p>
          <p className="summary__kcal">{totals.calories}<span> kcal from meals</span></p>
          <dl className="summary__list">
            <div><dt>Protein</dt><dd>{totals.protein}g</dd></div>
            <div><dt>Carbs</dt><dd>{totals.carbs}g</dd></div>
            <div><dt>Fats</dt><dd>{totals.fats}g</dd></div>
          </dl>
          {targetCalories ? (
            <p className="summary__tip">
              {Math.max(Math.round(targetCalories - totals.calories), 0)} kcal left for milk, fruit, nuts or an extra roti.
            </p>
          ) : (
            <button type="button" className="btn btn--light btn--small" onClick={onOpenPlanner}>
              Personalise my target
            </button>
          )}
        </aside>
      </div>

      <div className="week-print" aria-hidden="true">
        {week.map((d) => (
          <div key={d.day} className="week-print__day">
            <h3>{d.day}</h3>
            <ul>
              {d.meals.map((m) => (
                <li key={m.time}><strong>{m.time}:</strong> {m.food} ({mealCalories(m)} kcal)</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WeeklyPlan;
