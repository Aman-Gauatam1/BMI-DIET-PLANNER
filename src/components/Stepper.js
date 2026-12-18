import React from "react";

export const STEPS = ["Your details", "Results", "Choose goal", "Diet plan"];

const Stepper = ({ current, maxReached, onSelect }) => (
  <nav aria-label="Progress" className="stepper">
    <ol className="stepper__list">
      {STEPS.map((label, index) => {
        const state = index === current ? "current" : index < current || index <= maxReached ? "done" : "upcoming";
        const reachable = index <= maxReached;
        return (
          <li key={label} className={`stepper__item stepper__item--${state}`}>
            <button
              type="button"
              className="stepper__button"
              disabled={!reachable}
              aria-current={index === current ? "step" : undefined}
              onClick={() => onSelect(index)}
            >
              <span className="stepper__dot" aria-hidden="true">
                {index < current ? "\u2713" : index + 1}
              </span>
              <span className="stepper__label">{label}</span>
            </button>
          </li>
        );
      })}
    </ol>
    <div className="stepper__track" aria-hidden="true">
      <div className="stepper__fill" style={{ width: `${(current / (STEPS.length - 1)) * 100}%` }} />
    </div>
  </nav>
);

export default Stepper;
