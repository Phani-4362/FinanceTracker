import React, { useContext, useEffect } from "react";
import { FinanceContext } from "./context/FinanceContext";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Filters from "./components/Filters";
import ExpenseChart from "./components/ExpenseChart";
import IncomeExpenseChart from "./components/IncomeExpenseChart";
import MonthlyTrendChart from "./components/MonthlyTrendChart";

function App() {
  const { state } = useContext(FinanceContext);

  useEffect(() => {
    document.body.className = state.ui.theme;
  }, [state.ui.theme]);

  const filteredTransactions = state.transactions.filter((t) => {
    if (state.view === "INCOME" && t.type !== "INCOME") return false;
    if (state.view === "EXPENSE" && t.type !== "EXPENSE") return false;

    if (state.filters.type !== "ALL" && t.type !== state.filters.type) {
      return false;
    }

    if (state.filters.category && t.category !== state.filters.category) {
      return false;
    }

    if (
      state.filters.startDate &&
      new Date(t.date) < new Date(state.filters.startDate)
    ) {
      return false;
    }

    if (
      state.filters.endDate &&
      new Date(t.date) > new Date(state.filters.endDate)
    ) {
      return false;
    }

    return true;
  });

  const isHome = state.view === "HOME";
  const isIncome = state.view === "INCOME";
  const isExpense = state.view === "EXPENSE";

  if (state.ui.showFilters) {
    return (
      <div>
        <Navbar />

        <div className="container">
          <div className="filter-only-page">
            <div className="card premium-card filter-page-card">
              <Filters />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />

      <div className="container">
        <Dashboard transactions={filteredTransactions} />

        {isHome && (
          <div className="single-form-row">
            <div className="card premium-card">
              <TransactionForm />
            </div>
          </div>
        )}

        <div className="card premium-card transaction-card-full">
          <TransactionList transactions={filteredTransactions} />
        </div>

        <div className="chart-column">
          {isHome && (
            <>
              <div className="card premium-card">
                <ExpenseChart transactions={filteredTransactions} />
              </div>

              <div className="card premium-card">
                <IncomeExpenseChart transactions={filteredTransactions} />
              </div>

              <div className="card premium-card">
                <MonthlyTrendChart transactions={filteredTransactions} />
              </div>
            </>
          )}

          {isIncome && (
            <>
              <div className="card premium-card">
                <IncomeExpenseChart transactions={filteredTransactions} />
              </div>

              <div className="card premium-card">
                <MonthlyTrendChart transactions={filteredTransactions} />
              </div>
            </>
          )}

          {isExpense && (
            <>
              <div className="card premium-card">
                <ExpenseChart transactions={filteredTransactions} />
              </div>

              <div className="card premium-card">
                <MonthlyTrendChart transactions={filteredTransactions} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;