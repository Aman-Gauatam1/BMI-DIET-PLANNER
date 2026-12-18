import React from "react";

const Header = ({ view, onNavigate }) => (
  <header className="site-header">
    <div className="site-header__inner">
      <button type="button" className="brand" onClick={() => onNavigate("planner")}>
        <span className="brand__mark" aria-hidden="true">N</span>
        <span className="brand__name">NutriPlan</span>
      </button>
      <nav aria-label="Main">
        <ul className="nav-list">
          <li>
            <button
              type="button"
              className="nav-link"
              aria-current={view === "planner" ? "page" : undefined}
              onClick={() => onNavigate("planner")}
            >
              Planner
            </button>
          </li>
          <li>
            <button
              type="button"
              className="nav-link"
              aria-current={view === "about" ? "page" : undefined}
              onClick={() => onNavigate("about")}
            >
              How it works
            </button>
          </li>
        </ul>
      </nav>
    </div>
  </header>
);

export default Header;
