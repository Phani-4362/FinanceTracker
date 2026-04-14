import React, { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

function CategoryBreakdown() {
  const { state } = useContext(FinanceContext);

  const breakdown = {};

  state.transactions.forEach((t) => {
    if (t.type === "EXPENSE") {
      if (!breakdown[t.category]) {
        breakdown[t.category] = 0;
      }
      breakdown[t.category] += t.amount;
    }
  });

  return (
    <div>
      <h2>Category Breakdown</h2>

      {Object.keys(breakdown).map((cat) => (
        <p key={cat}>
          {cat}: ${breakdown[cat]}
        </p> 
      ))}
    </div>
  );
}

export default CategoryBreakdown;