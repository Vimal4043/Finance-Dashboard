export const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(amount || 0);
};

export const calculateSummary = (transactions) => {
    const income = transactions
        .filter((item) => item.type === "Income")
        .reduce((sum, item) => sum + Number(item.amount), 0);

    const expenses = transactions
        .filter((item) => item.type === "Expense")
        .reduce((sum, item) => sum + Number(item.amount), 0);

    const balance = income - expenses;
    const savings = balance > 0 ? balance : 0;

    return [
        { id: 1, title: "Total Balance", value: balance, tone: "primary" },
        { id: 2, title: "Income", value: income, tone: "success" },
        { id: 3, title: "Expenses", value: expenses, tone: "danger" },
        { id: 4, title: "Savings", value: savings, tone: "info" },
    ];
};

export const getCategories = (transactions) => {
    return ["All", ...new Set(transactions.map((item) => item.category))];
};

export const getTypes = (transactions) => {
    return ["All", ...new Set(transactions.map((item) => item.type))];
};

export const getExpensePieData = (transactions) => {
    const expenseTransactions = transactions.filter((item) => item.type === "Expense");

    const grouped = expenseTransactions.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + Number(item.amount);
        return acc;
    }, {});

    return Object.entries(grouped).map(([name, value]) => ({ name, value }));
};

export const getInsights = (transactions, monthlyData) => {
    const expenses = transactions.filter((item) => item.type === "Expense");

    const categoryTotals = expenses.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + Number(item.amount);
        return acc;
    }, {});

    const highestSpendingCategoryEntry =
        Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0] || null;

    const lastMonth = monthlyData[monthlyData.length - 1];
    const previousMonth = monthlyData[monthlyData.length - 2];

    let monthlyComparison = "Not enough monthly data";
    if (lastMonth && previousMonth) {
        const diff = lastMonth.expense - previousMonth.expense;
        monthlyComparison =
            diff > 0
                ? `Expenses increased by ${formatCurrency(diff)} from ${previousMonth.month} to ${lastMonth.month}`
                : diff < 0
                    ? `Expenses dropped by ${formatCurrency(Math.abs(diff))} from ${previousMonth.month} to ${lastMonth.month}`
                    : `Expenses stayed the same from ${previousMonth.month} to ${lastMonth.month}`;
    }

    const totalIncome = transactions
        .filter((item) => item.type === "Income")
        .reduce((sum, item) => sum + Number(item.amount), 0);

    const totalExpense = expenses.reduce((sum, item) => sum + Number(item.amount), 0);

    const cashFlowStatus =
        totalIncome > totalExpense
            ? `You are currently cash-flow positive by ${formatCurrency(totalIncome - totalExpense)}`
            : `Your expenses are higher than income by ${formatCurrency(totalExpense - totalIncome)}`;

    return {
        highestSpendingCategory: highestSpendingCategoryEntry
            ? `${highestSpendingCategoryEntry[0]} (${formatCurrency(highestSpendingCategoryEntry[1])})`
            : "No expense data available",
        monthlyComparison,
        cashFlowStatus,
    };
};

export const getCardTone = (tone) => {
    const map = {
        primary: "bg-purple-600 text-white",
        success: "bg-emerald-600 text-white",
        danger: "bg-rose-600 text-white",
        info: "bg-orange-600 text-white",
    };

    return map[tone] || "bg-white text-slate-900";
};