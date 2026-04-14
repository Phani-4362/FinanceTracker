import React, { useContext, useMemo } from "react";
import { FinanceContext } from "../context/FinanceContext";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import {
  calculateIncome,
  calculateExpenses
} from "../utils/calculations";

function IncomeExpenseChart() {
  const { state } = useContext(FinanceContext);

  const data = useMemo(() => [
    { name: "Income", value: calculateIncome(state.transactions) },
    { name: "Expense", value: calculateExpenses(state.transactions) }
  ], [state.transactions]);

  return (
    <div className="card">
      <h2>Income vs Expense</h2>

      <BarChart width={300} height={250} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#38bdf8" />
      </BarChart>
    </div>
  );
}

export default IncomeExpenseChart;