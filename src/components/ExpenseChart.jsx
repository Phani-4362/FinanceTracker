import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";
import { getCategoryBreakdown } from "../utils/calculations";

const COLORS = [
  "#38bdf8",
  "#22c55e",
  "#f97316",
  "#ef4444",
  "#a855f7",
  "#eab308",
  "#14b8a6",
  "#f43f5e"
];

function ExpenseChart({ transactions = [] }) {
  const data = useMemo(() => {
    const breakdown = getCategoryBreakdown(transactions);

    return Object.keys(breakdown).map((key) => ({
      name: key,
      value: breakdown[key]
    }));
  }, [transactions]);

  if (data.length === 0) {
    return (
      <div>
        <h2>Expense Breakdown</h2>
        <p>No expense data available</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Expense Breakdown</h2>

      <div style={{ width: "100%", height: 320 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={110}
              label
            >
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [`$${value}`, "Amount"]} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ExpenseChart;