export function calculateIncome(transactions = []) {
  return transactions
    .filter(t => t.type === "INCOME")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function calculateExpenses(transactions = []) {
  return transactions
    .filter(t => t.type === "EXPENSE")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function calculateBalance(transactions = []) {
  return calculateIncome(transactions) - calculateExpenses(transactions);
}

export function getCategoryBreakdown(transactions = []) {
  return transactions
    .filter(t => t.type === "EXPENSE")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
}