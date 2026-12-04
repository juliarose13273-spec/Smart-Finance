function predictExpenses(payments) {
  if (!payments || payments.length === 0) {
    return {
      message: "Not enough payment data to predict expenses.",
      predictedExpense: 0,
      suggestion: "Add some payment records to get predictions."
    };
  }

  const monthlyTotals = {};

  payments.forEach((payment) => {
    const date = new Date(payment.dueDate);

    const monthKey = `${date.getFullYear()}-${date.getMonth() + 1}`;

    monthlyTotals[monthKey] =
      (monthlyTotals[monthKey] || 0) + Number(payment.amount || 0);
  });

  const monthlyValues = Object.values(monthlyTotals);

  const averageExpense =
    monthlyValues.reduce((sum, amount) => sum + amount, 0) /
    monthlyValues.length;

  const predictedExpense = Math.round(averageExpense);

  return {
    message: "Expense prediction generated successfully!",
    monthsAnalyzed: monthlyValues.length,
    predictedExpense,
    suggestion:
      "Plan your monthly budget around this estimate. Actual expenses may vary."
  };
}

module.exports = predictExpenses;