import React, { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

function TransactionList({ transactions }) {
  const { dispatch } = useContext(FinanceContext);

  if (!transactions || transactions.length === 0) {
    return <p>No transactions found</p>;
  }

  return (
    <div>
      <h2>📋 Transactions</h2>

      {transactions.map((t) => (
        <div
          key={t.id}
          className={`transaction ${
            t.type === "INCOME" ? "income" : "expense"
          }`}
        >
          <div className="transaction-main-row">
            <div className="transaction-type">
              {t.type === "INCOME" ? "Income" : "Expense"}
            </div>

            <div className="transaction-amount">
              ${t.amount}
            </div>
          </div>

          <div className="transaction-sub-row">
            <div className="transaction-category">
              {t.category}
            </div>

            <div className="transaction-date">
              {t.date}
            </div>
          </div>

          <div className="transaction-actions">
            <button
              onClick={() =>
                dispatch({ type: "DELETE", payload: t.id })
              }
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;