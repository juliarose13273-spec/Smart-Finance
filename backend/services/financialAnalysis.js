function generateFinancialAnalysis(payments) {
    const totalPayments = payments.reduce(
        (sum, payment) => sum + Number(payment.amount || 0),
        0
    );

    const paidPayments = payments.filter(
        payment => payment.status === "Paid"
    );

    const pendingPayments = payments.filter(
        payment => payment.status === "Pending"
    );

    const overduePayments = payments.filter(
        payment => payment.status === "Overdue"
    );

    const totalPaid = paidPayments.reduce(
        (sum, payment) => sum + Number(payment.amount || 0),
        0
    );

    const totalPending = pendingPayments.reduce(
        (sum, payment) => sum + Number(payment.amount || 0),
        0
    );

    const totalOverdue = overduePayments.reduce(
        (sum, payment) => sum + Number(payment.amount || 0),
        0
    );

    const categoryTotals = {};

    payments.forEach(payment => {
        const category = payment.category || "Other";

        categoryTotals[category] =
            (categoryTotals[category] || 0) +
            Number(payment.amount || 0);
    });

    const highestCategory = Object.entries(categoryTotals)
        .sort((a, b) => b[1] - a[1])[0];

    const suggestions = [];

    if (overduePayments.length > 0) {
        suggestions.push(
            `You have ${overduePayments.length} overdue payment(s). Review their due dates and arrange payment if appropriate.`
        );
    }

    if (pendingPayments.length > 0) {
        suggestions.push(
            `You have ${pendingPayments.length} pending payment(s) worth ₹${totalPending.toFixed(2)}. Plan for these upcoming expenses.`
        );
    }

    if (highestCategory) {
        suggestions.push(
            `${highestCategory[0]} has the highest recorded payment total: ₹${highestCategory[1].toFixed(2)}. Review this category in your budget.`
        );
    }

    if (payments.length === 0) {
        suggestions.push(
            "Add your payments to receive a financial analysis."
        );
    }

    if (suggestions.length === 0) {
        suggestions.push(
            "All recorded payments are marked as paid. Keep tracking your upcoming expenses."
        );
    }

    return {
        totalPayments: Number(totalPayments.toFixed(2)),
        totalPaid: Number(totalPaid.toFixed(2)),
        totalPending: Number(totalPending.toFixed(2)),
        totalOverdue: Number(totalOverdue.toFixed(2)),
        paidCount: paidPayments.length,
        pendingCount: pendingPayments.length,
        overdueCount: overduePayments.length,
        highestCategory: highestCategory
            ? {
                name: highestCategory[0],
                amount: Number(highestCategory[1].toFixed(2))
            }
            : null,
        suggestions
    };
}

module.exports = generateFinancialAnalysis;