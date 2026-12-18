import React, { useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { calculateBMI, healthyWeightRange } from "../utils/health";

export const today = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(undefined, { day: "numeric", month: "short" });

const Progress = ({ entries, onAdd, onRemove, heightCm }) => {
  const [date, setDate] = useState(today);
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  const first = sorted[0];
  const latest = sorted[sorted.length - 1];
  const change = first && latest ? latest.weight - first.weight : 0;
  const range = heightCm ? healthyWeightRange(heightCm) : null;

  const weights = sorted.map((e) => e.weight);
  const yMin = Math.floor(Math.min(...weights, range ? range.min : Infinity) - 2);
  const yMax = Math.ceil(Math.max(...weights, range ? range.max : -Infinity) + 2);

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = Number(weight);
    if (!value || value < 25 || value > 300) {
      setError("Enter a weight between 25 and 300 kg.");
      return;
    }
    if (!date || date > today()) {
      setError("Choose a date that is today or earlier.");
      return;
    }
    setError("");
    onAdd({ date, weight: Math.round(value * 10) / 10 });
    setWeight("");
  };

  return (
    <section className="step" aria-labelledby="progress-title">
      <div className="step__head">
        <p className="eyebrow">Progress</p>
        <h2 id="progress-title" className="step__title">Track your weight</h2>
        <p className="step__lead">Log your weight regularly to see your trend. Entries are saved in this browser.</p>
      </div>

      <form className="log-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="log-date" className="field__label">Date</label>
          <div className="field__control">
            <input id="log-date" type="date" max={today()} value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="log-weight" className="field__label">Weight</label>
          <div className={`field__control ${error ? "field__control--error" : ""}`}>
            <input
              id="log-weight"
              type="number"
              inputMode="decimal"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "log-error" : undefined}
            />
            <span className="field__unit">kg</span>
          </div>
        </div>
        <button type="submit" className="btn btn--primary">Add entry</button>
        {error && <p id="log-error" className="field__error log-form__error" role="alert">{error}</p>}
      </form>

      {sorted.length === 0 ? (
        <div className="empty">
          <p className="empty__title">No entries yet</p>
          <p className="empty__text">Add your first weight above to start your progress chart.</p>
        </div>
      ) : (
        <>
          <div className="stat-grid">
            <div className="stat">
              <p className="eyebrow">Current</p>
              <p className="stat__value">{latest.weight} kg</p>
              {heightCm ? <p className="stat__hint">BMI {calculateBMI(latest.weight, heightCm).toFixed(1)}</p> : null}
            </div>
            <div className="stat">
              <p className="eyebrow">Change</p>
              <p className="stat__value">{change > 0 ? "+" : ""}{change.toFixed(1)} kg</p>
              <p className="stat__hint">since {formatDate(first.date)}</p>
            </div>
            <div className="stat">
              <p className="eyebrow">Entries</p>
              <p className="stat__value">{sorted.length}</p>
              <p className="stat__hint">{range ? `Healthy: ${range.min}–${range.max} kg` : "Add height in planner"}</p>
            </div>
          </div>

          <figure className="chart">
            <figcaption className="sr-only">
              Weight over time, from {first.weight} kg on {formatDate(first.date)} to {latest.weight} kg on {formatDate(latest.date)}.
            </figcaption>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={sorted} margin={{ top: 10, right: 12, bottom: 0, left: -12 }}>
                <CartesianGrid stroke="var(--line)" vertical={false} />
                {range && (
                  <ReferenceArea y1={range.min} y2={range.max} fill="var(--leaf-soft)" fillOpacity={0.7} ifOverflow="hidden" />
                )}
                <XAxis dataKey="date" tickFormatter={formatDate} tick={{ fill: "var(--muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[yMin, yMax]} tick={{ fill: "var(--muted)", fontSize: 12 }} axisLine={false} tickLine={false} unit=" kg" width={64} />
                <Tooltip
                  labelFormatter={formatDate}
                  formatter={(value) => [`${value} kg`, "Weight"]}
                  contentStyle={{ borderRadius: 10, border: "1px solid var(--line)" }}
                />
                <Line type="monotone" dataKey="weight" stroke="var(--leaf)" strokeWidth={3} dot={{ r: 4, fill: "var(--leaf)" }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
            {range && <p className="chart__legend"><span aria-hidden="true" className="chart__swatch" /> Healthy weight range for your height</p>}
          </figure>

          <ul className="log-list" aria-label="Weight entries">
            {[...sorted].reverse().map((entry) => (
              <li key={entry.date} className="log-list__item">
                <span>{formatDate(entry.date)}</span>
                <strong>{entry.weight} kg</strong>
                <button type="button" className="link-btn" onClick={() => onRemove(entry.date)}>
                  Remove<span className="sr-only"> entry for {formatDate(entry.date)}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
};

export default Progress;
