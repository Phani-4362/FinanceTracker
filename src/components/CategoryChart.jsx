import React, { useContext, useMemo } from "react";
import { FinanceContext } from "../context/FinanceContext";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { getCategoryBreakdown } from "../utils/calculations";

const COLORS = ["#38bdf8", "#22c55e", "#f97316", "#ef4444", "#a855f7"];

function CategoryChart() {
  const { state } = useContext(FinanceContext);

  const data = useMemo(() => {
    const breakdown = getCategoryBreakdown(state.transactions || []);

    return Object.keys(breakdown).map(key => ({
      name: key,
      value: breakdown[key]
    }));
  }, [state.transactions]);

  return (
    <div className="card">
      <h2>Expenses Category Breakdown</h2>

      <PieChart width={300} height={300}>
        <Pie data={data} dataKey="value" nameKey="name" outerRadius={100}>
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}

export default CategoryChart;