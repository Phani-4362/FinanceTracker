import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

function MonthlyTrendChart({ transactions = [] }) {
  const data = useMemo(() => {
    const monthlyMap = {};

    transactions.forEach((t) => {
      if (!t.date) return;

      const date = new Date(t.date);
      if (Number.isNaN(date.getTime())) return;

      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

      if (!monthlyMap[key]) {
        monthlyMap[key] = {
          month: key,
          income: 0,
          expense: 0
        };
      }

      if (t.type === "INCOME") {
        monthlyMap[key].income += Number(t.amount || 0);
      } else if (t.type === "EXPENSE") {
        monthlyMap[key].expense += Number(t.amount || 0);
      }
    });

    return Object.values(monthlyMap).sort((a, b) =>
      a.month.localeCompare(b.month)
    );
  }, [transactions]);

  if (data.length === 0) {
    return (
      <div>
        <h2>Monthly Trend</h2>
        <p>No monthly data available</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Monthly Trend</h2>

      <div style={{ width: "100%", height: 320 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => [`$${value}`, "Amount"]} />
            <Legend />
            <Line
              type="monotone"
              dataKey="income"
              stroke="#22c55e"
              strokeWidth={3}
            />
            <Line
              type="monotone"
              dataKey="expense"
              stroke="#ef4444"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default MonthlyTrendChart;