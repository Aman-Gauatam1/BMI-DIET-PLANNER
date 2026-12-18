import React from "react";
import { BMI_RANGES } from "../utils/health";

const GAUGE_MIN = 12;
const GAUGE_MAX = 40;

const BMIGauge = ({ bmi, category }) => {
  const clamped = Math.min(Math.max(bmi, GAUGE_MIN), GAUGE_MAX);
  const position = ((clamped - GAUGE_MIN) / (GAUGE_MAX - GAUGE_MIN)) * 100;

  return (
    <div className="gauge">
      <div className="gauge__bar" role="img" aria-label={`BMI ${bmi.toFixed(1)}, ${category.label}`}>
        {BMI_RANGES.map((range) => {
          const start = Math.max(range.min, GAUGE_MIN);
          const width = ((range.max - start) / (GAUGE_MAX - GAUGE_MIN)) * 100;
          return (
            <span
              key={range.id}
              className={`gauge__segment gauge__segment--${range.id} ${range.id === category.id ? "is-active" : ""}`}
              style={{ width: `${width}%` }}
            />
          );
        })}
        <span className="gauge__marker" style={{ left: `${position}%` }} />
      </div>
      <div className="gauge__labels" aria-hidden="true">
        {BMI_RANGES.map((range) => (
          <span key={range.id} className={range.id === category.id ? "is-active" : ""}>{range.label}</span>
        ))}
      </div>
    </div>
  );
};

const ResultsStep = ({ results, onBack, onNext }) => {
  const { bmi, category, bmr, tdee, healthyRange } = results;

  return (
    <section className="step" aria-labelledby="results-title">
      <div className="step__head">
        <h2 id="results-title" className="step__title">Your results</h2>
        <p className="step__lead">Here is a snapshot of your body metrics and energy needs.</p>
      </div>

      <div className="bmi-card">
        <div className="bmi-card__top">
          <div>
            <p className="eyebrow">Body Mass Index</p>
            <p className="bmi-card__value">{bmi.toFixed(1)}</p>
          </div>
          <span className={`badge badge--${category.id}`}>{category.label}</span>
        </div>
        <BMIGauge bmi={bmi} category={category} />
        <p className="bmi-card__note">
          A healthy weight for your height is roughly <strong>{healthyRange.min}-{healthyRange.max} kg</strong>.
        </p>
      </div>

      <dl className="stat-grid">
        <div className="stat">
          <dt>BMR</dt>
          <dd>{Math.round(bmr)} <span>kcal/day</span></dd>
          <p className="stat__hint">Calories your body burns at complete rest.</p>
        </div>
        <div className="stat">
          <dt>Daily energy (TDEE)</dt>
          <dd>{Math.round(tdee)} <span>kcal/day</span></dd>
          <p className="stat__hint">Calories you burn including your activity.</p>
        </div>
      </dl>

      <div className="step__actions">
        <button type="button" className="btn btn--ghost" onClick={onBack}>Back</button>
        <button type="button" className="btn btn--primary" onClick={onNext}>Choose a goal</button>
      </div>
    </section>
  );
};

export default ResultsStep;
