// Format amount as currency: 5200 -> "$5,200"
export const formatCurrency = (amount) =>
  `$${Number(amount).toLocaleString('en-US', { minimumFractionDigits: 0 })}`;

// Format date string: "2026-04-03" -> "Apr 3, 2026"
export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

// Get "YYYY-MM" from a date string (used to group by month)
export const getMonthKey = (dateStr) => {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};

// Compute summary stats from transactions array
export const computeStats = (transactions) => {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  // Group expenses by category
  const byCategory = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    });

  const expensesByCategory = Object.entries(byCategory)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  // This month vs last month
  const now = new Date('2026-04-05');
  const thisMonth = getMonthKey(now.toISOString());
  const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonth = getMonthKey(lastMonthDate.toISOString());

  const thisMonthExp = transactions
    .filter((t) => t.type === 'expense' && getMonthKey(t.date) === thisMonth)
    .reduce((sum, t) => sum + t.amount, 0);

  const lastMonthExp = transactions
    .filter((t) => t.type === 'expense' && getMonthKey(t.date) === lastMonth)
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyChangePct = lastMonthExp > 0
    ? (((thisMonthExp - lastMonthExp) / lastMonthExp) * 100).toFixed(1)
    : 0;

  return {
    income,
    expenses,
    balance: income - expenses,
    expensesByCategory,
    thisMonthExp,
    lastMonthExp,
    monthlyChangePct,
    topCategory: expensesByCategory[0] || null,
  };
};

// Download transactions as a CSV file
export const exportToCSV = (transactions) => {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  const rows = transactions.map((t) => [t.date, t.description, t.category, t.type, t.amount]);
  const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'transactions.csv';
  a.click();
  URL.revokeObjectURL(url);
};

// Simple unique ID generator
export const generateId = () => Date.now();
