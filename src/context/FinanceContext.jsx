import React, { createContext, useReducer, useEffect } from "react";

export const FinanceContext = createContext();

const initialState = {
  transactions: [],
  filters: {
    type: "ALL",
    category: "",
    startDate: "",
    endDate: ""
  },
  view: "HOME",
  ui: {
    theme: "dark",
    showFilters: false
  }
};

function reducer(state, action) {
  switch (action.type) {
    case "SET":
      return {
        ...state,
        transactions: action.payload
      };

    case "ADD":
      return {
        ...state,
        transactions: [action.payload, ...state.transactions]
      };

    case "DELETE":
      return {
        ...state,
        transactions: state.transactions.filter(
          (t) => t.id !== action.payload
        )
      };

    case "SET_FILTERS":
      return {
        ...state,
        filters: action.payload
      };

    case "SET_VIEW":
      return {
        ...state,
        view: action.payload,
        ui: {
          ...state.ui,
          showFilters: false
        }
      };

    case "SET_THEME":
      return {
        ...state,
        ui: {
          ...state.ui,
          theme: action.payload
        }
      };

    case "TOGGLE_FILTERS":
      return {
        ...state,
        ui: {
          ...state.ui,
          showFilters: !state.ui.showFilters
        }
      };

    case "OPEN_FILTERS":
      return {
        ...state,
        ui: {
          ...state.ui,
          showFilters: true
        }
      };

    case "CLOSE_FILTERS":
      return {
        ...state,
        ui: {
          ...state.ui,
          showFilters: false
        }
      };

    default:
      return state;
  }
}

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("transactions")) || [];
    dispatch({ type: "SET", payload: data });
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(state.transactions));
  }, [state.transactions]);

  return (
    <FinanceContext.Provider value={{ state, dispatch }}>
      {children}
    </FinanceContext.Provider>
  );
}