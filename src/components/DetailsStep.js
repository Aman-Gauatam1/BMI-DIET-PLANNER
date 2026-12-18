import React from "react";
import { ACTIVITY_LEVELS } from "../utils/health";

const NumberField = ({ id, label, unit, value, onChange, error, min, max }) => (
  <div className="field">
    <label htmlFor={id} className="field__label">{label}</label>
    <div className={`field__control ${error ? "field__control--error" : ""}`}>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      <span className="field__unit">{unit}</span>
    </div>
    {error && <p id={`${id}-error`} className="field__error">{error}</p>}
  </div>
);

const DetailsStep = ({ details, onChange, errors, onSubmit }) => {
  const update = (key) => (value) => onChange({ ...details, [key]: value });

  return (
    <form
      className="step"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <div className="step__head">
        <h2 className="step__title">Tell us about yourself</h2>
        <p className="step__lead">We use these details to calculate your BMI and daily calorie needs.</p>
      </div>

      <fieldset className="choice-group">
        <legend className="field__label">Sex</legend>
        <div className="segmented">
          {["male", "female"].map((sex) => (
            <label key={sex} className="segmented__option">
              <input
                type="radio"
                name="sex"
                value={sex}
                checked={details.sex === sex}
                onChange={() => update("sex")(sex)}
              />
              <span>{sex === "male" ? "Male" : "Female"}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field-grid">
        <NumberField id="age" label="Age" unit="years" min={10} max={100} value={details.age} onChange={update("age")} error={errors.age} />
        <NumberField id="height" label="Height" unit="cm" min={100} max={250} value={details.height} onChange={update("height")} error={errors.height} />
        <NumberField id="weight" label="Weight" unit="kg" min={25} max={300} value={details.weight} onChange={update("weight")} error={errors.weight} />
      </div>

      <fieldset className="choice-group">
        <legend className="field__label">Activity level</legend>
        <div className="activity-grid">
          {ACTIVITY_LEVELS.map((level) => (
            <label key={level.id} className="tile">
              <input
                type="radio"
                name="activity"
                value={level.id}
                checked={details.activity === level.id}
                onChange={() => update("activity")(level.id)}
              />
              <span className="tile__body">
                <span className="tile__title">{level.label}</span>
                <span className="tile__hint">{level.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="step__actions step__actions--end">
        <button type="submit" className="btn btn--primary">Calculate my results</button>
      </div>
    </form>
  );
};

export default DetailsStep;
