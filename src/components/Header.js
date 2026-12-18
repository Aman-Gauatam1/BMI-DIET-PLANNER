import React from "react";

export const NAV_ITEMS = [
  { id: "planner", label: "Planner" },
  { id: "weekly", label: "Weekly plan" },
  { id: "progress", label: "Progress" },
  { id: "coach", label: "AI coach" },
  { id: "about", label: "How it works" },
];

const Header = ({ view, onNavigate }) => (
  <header className="site-header">
    <div className="site-header__inner">
      <button type="button" className="brand" onClick={() => onNavigate("planner")}>
        <span className="brand__mark" aria-hidden="true">N</span>
        <span className="brand__name">NutriPlan</span>
      </button>
      <nav aria-label="Main" className="nav">
        <ul className="nav-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className="nav-link"
                aria-current={view === item.id ? "page" : undefined}
                onClick={() => onNavigate(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </header>
);

export default Header;
