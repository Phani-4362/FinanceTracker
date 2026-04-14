// validation.js

export function validateTransaction({ amount, category, date }) {
  if (!amount || amount <= 0) {
    return "Amount must be greater than 0";
  }

  if (!category) {
    return "Category is required";
  }

  if (!date) {
    return "Date is required";
  }

  return null;
}