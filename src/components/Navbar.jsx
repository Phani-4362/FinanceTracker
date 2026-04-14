import React, { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

function Navbar() {
  const { state, dispatch } = useContext(FinanceContext);

  const setView = (view) => {
    dispatch({ type: "SET_VIEW", payload: view });
  };

  return (
    <div className="navbar">
      <div className="nav-left">
        <h2>💰 Finance Tracker Pro</h2>
      </div>

      <div className="nav-center">
        <button
          className={state.view === "HOME" && !state.ui.showFilters ? "active-nav" : ""}
          onClick={() => setView("HOME")}
        >
          Home
        </button>

        <button
          className={state.view === "INCOME" && !state.ui.showFilters ? "active-nav" : ""}
          onClick={() => setView("INCOME")}
        >
          Income
        </button>

        <button
          className={state.view === "EXPENSE" && !state.ui.showFilters ? "active-nav" : ""}
          onClick={() => setView("EXPENSE")}
        >
          Expenses
        </button>

        <button
          className={state.ui.showFilters ? "active-nav" : ""}
          onClick={() => dispatch({ type: "OPEN_FILTERS" })}
        >
          Filters
        </button>
      </div>

      <div className="nav-right">
        <button
          className="theme-btn"
          onClick={() =>
            dispatch({
              type: "SET_THEME",
              payload: state.ui.theme === "dark" ? "light" : "dark"
            })
          }
        >
          {state.ui.theme === "dark" ? "🌙" : "☀️"}
        </button>
      </div>
    </div>
  );
}

export default Navbar;