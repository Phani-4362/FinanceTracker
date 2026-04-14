import React, { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";

function Filters() {
  const { state, dispatch } = useContext(FinanceContext);

  const [localFilters, setLocalFilters] = useState({
    type: state.filters.type,
    category: state.filters.category,
    startDate: state.filters.startDate,
    endDate: state.filters.endDate
  });

  const categories = [
    "Food",
    "Travel",
    "Shopping",
    "Bills",
    "Entertainment",
    "Health",
    "Education",
    "Salary",
    "Freelance",
    "Other"
  ];

  const applyFilters = () => {
    dispatch({
      type: "SET_FILTERS",
      payload: localFilters
    });

    dispatch({ type: "CLOSE_FILTERS" });
  };

  const resetFilters = () => {
    const resetData = {
      type: "ALL",
      category: "",
      startDate: "",
      endDate: ""
    };

    setLocalFilters(resetData);
    dispatch({
      type: "SET_FILTERS",
      payload: resetData
    });
    dispatch({ type: "CLOSE_FILTERS" });
  };

  return (
    <div>
      <div className="filter-header">
        <h2>Filters</h2>
        <button
          className="close-filter-btn"
          onClick={() => dispatch({ type: "CLOSE_FILTERS" })}
        >
          ✕
        </button>
      </div>

      <select
        value={localFilters.type}
        onChange={(e) =>
          setLocalFilters({ ...localFilters, type: e.target.value })
        }
      >
        <option value="ALL">All</option>
        <option value="INCOME">Income</option>
        <option value="EXPENSE">Expense</option>
      </select>

      <select
        value={localFilters.category}
        onChange={(e) =>
          setLocalFilters({ ...localFilters, category: e.target.value })
        }
      >
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={localFilters.startDate}
        onChange={(e) =>
          setLocalFilters({ ...localFilters, startDate: e.target.value })
        }
      />

      <input
        type="date"
        value={localFilters.endDate}
        onChange={(e) =>
          setLocalFilters({ ...localFilters, endDate: e.target.value })
        }
      />

      <div className="filter-actions">
        <button onClick={applyFilters}>Apply Filters</button>
        <button className="secondary-btn" onClick={resetFilters}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default Filters;