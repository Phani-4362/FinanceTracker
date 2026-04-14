import React, { useState, useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

function TransactionForm() {
  const { dispatch } = useContext(FinanceContext);

  const [type, setType] = useState("EXPENSE");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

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

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount || amount <= 0) {
      alert("Enter valid amount");
      return;
    }

    if (!category) {
      alert("Select category");
      return;
    }

    if (!date) {
      alert("Select date");
      return;
    }

    dispatch({
      type: "ADD",
      payload: {
        id: Date.now(),
        type,
        amount: Number(amount),
        category,
        date
      }
    });

    setAmount("");
    setCategory("");
    setDate("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Transaction</h2>

      {/* TYPE */}
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="INCOME">Income</option>
        <option value="EXPENSE">Expense</option>
      </select>

      {/* AMOUNT */}
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      {/* CATEGORY DROPDOWN */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Select Category</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      {/* DATE */}
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default TransactionForm;