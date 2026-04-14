import React, { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";
import {
  calculateIncome,
  calculateExpenses,
  calculateBalance
} from "../utils/calculations";

function Dashboard() {
  const { state } = useContext(FinanceContext);

  const income = calculateIncome(state.transactions);
  const expense = calculateExpenses(state.transactions);
  const balance = calculateBalance(state.transactions);

  return (
    <div className="dashboard">
      <div className="box">
        <h3>Income</h3>
        <p>${income}</p>
      </div>

      <div className="box">
        <h3>Expense</h3>
        <p>${expense}</p>
      </div>

      <div className="box">
        <h3>Balance</h3>
        <p style={{ color: balance < 0 ? "red" : "limegreen" }}>
          ${balance}
        </p>
      </div>
    </div>
  );
}

export default Dashboard;