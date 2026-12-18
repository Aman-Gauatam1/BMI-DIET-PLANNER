import React from "react";

const ITEMS = [
  {
    title: "BMI",
    body: "Body Mass Index = weight (kg) divided by height (m) squared. 18.5 to 24.9 is considered a healthy range.",
  },
  {
    title: "BMR",
    body: "Basal Metabolic Rate uses the Mifflin-St Jeor equation: 10 x weight + 6.25 x height - 5 x age, +5 for men or -161 for women.",
  },
  {
    title: "TDEE",
    body: "Total Daily Energy Expenditure multiplies your BMR by an activity factor, from 1.2 (sedentary) to 1.725 (very active).",
  },
  {
    title: "Diet plan",
    body: "Your goal adjusts your TDEE into a daily target, then we suggest a vegetarian Indian meal plan with a macro breakdown.",
  },
];

const About = ({ onStart }) => (
  <section className="step" aria-labelledby="about-title">
    <div className="step__head">
      <h2 id="about-title" className="step__title">How it works</h2>
      <p className="step__lead">The planner walks you through four simple steps. Here is the science behind each number.</p>
    </div>
    <dl className="about-grid">
      {ITEMS.map((item) => (
        <div key={item.title} className="about-item">
          <dt>{item.title}</dt>
          <dd>{item.body}</dd>
        </div>
      ))}
    </dl>
    <p className="disclaimer">
      This tool is for educational purposes only and is not a substitute for advice from a doctor or dietitian.
    </p>
    <div className="step__actions step__actions--end">
      <button type="button" className="btn btn--primary" onClick={onStart}>Open the planner</button>
    </div>
  </section>
);

export default About;
