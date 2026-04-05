// ── Mock Transactions ─────────────────────────────────────────────────────────
export const MOCK_TRANSACTIONS = [
  { id: 1,  date: "2026-04-03", description: "Monthly salary",         category: "Salary",        type: "income",  amount: 5200 },
  { id: 2,  date: "2026-04-02", description: "Client project payment",  category: "Freelance",     type: "income",  amount: 1200 },
  { id: 3,  date: "2026-04-01", description: "Grocery shopping",        category: "Food",          type: "expense", amount: 85   },
  { id: 4,  date: "2026-03-31", description: "Electricity bill",        category: "Bills",         type: "expense", amount: 250  },
  { id: 5,  date: "2026-03-30", description: "Concert tickets",         category: "Entertainment", type: "expense", amount: 120  },
  { id: 6,  date: "2026-03-28", description: "Flight booking",          category: "Travel",        type: "expense", amount: 450  },
  { id: 7,  date: "2026-03-25", description: "Online shopping",         category: "Shopping",      type: "expense", amount: 180  },
  { id: 8,  date: "2026-03-22", description: "Doctor visit",            category: "Health",        type: "expense", amount: 95   },
  { id: 9,  date: "2026-03-20", description: "Freelance consulting",    category: "Freelance",     type: "income",  amount: 800  },
  { id: 10, date: "2026-03-18", description: "Internet + phone",        category: "Bills",         type: "expense", amount: 320  },
  { id: 11, date: "2026-03-15", description: "Weekly groceries",        category: "Food",          type: "expense", amount: 200  },
  { id: 12, date: "2026-03-12", description: "Design project",          category: "Freelance",     type: "income",  amount: 600  },
  { id: 13, date: "2026-03-10", description: "Streaming subscriptions", category: "Entertainment", type: "expense", amount: 75   },
  { id: 14, date: "2026-03-08", description: "Clothing",                category: "Shopping",      type: "expense", amount: 340  },
  { id: 15, date: "2026-03-05", description: "Uber rides",              category: "Travel",        type: "expense", amount: 150  },
  { id: 16, date: "2026-03-02", description: "Pharmacy",                category: "Health",        type: "expense", amount: 45   },
  { id: 17, date: "2026-02-28", description: "Monthly salary",          category: "Salary",        type: "income",  amount: 5200 },
  { id: 18, date: "2026-02-25", description: "Consulting payment",      category: "Freelance",     type: "income",  amount: 500  },
  { id: 19, date: "2026-02-20", description: "Gym membership",          category: "Health",        type: "expense", amount: 60   },
  { id: 20, date: "2026-02-15", description: "Groceries",               category: "Food",          type: "expense", amount: 175  },
  { id: 21, date: "2026-02-10", description: "Water bill",              category: "Bills",         type: "expense", amount: 85   },
  { id: 22, date: "2026-02-05", description: "Movie night",             category: "Entertainment", type: "expense", amount: 40   },
  { id: 23, date: "2026-01-31", description: "Monthly salary",          category: "Salary",        type: "income",  amount: 5200 },
  { id: 24, date: "2026-01-20", description: "Shoes",                   category: "Shopping",      type: "expense", amount: 120  },
  { id: 25, date: "2026-01-15", description: "Bus pass",                category: "Travel",        type: "expense", amount: 45   },
];

// ── Balance trend (static for chart) ─────────────────────────────────────────
export const BALANCE_TREND = [
  { month: "Oct", balance: 13200 },
  { month: "Nov", balance: 14800 },
  { month: "Dec", balance: 13500 },
  { month: "Jan", balance: 15200 },
  { month: "Feb", balance: 16100 },
  { month: "Mar", balance: 17800 },
  { month: "Apr", balance: 20500 },
];

// ── Category colors ───────────────────────────────────────────────────────────
export const CATEGORY_COLORS = {
  Food:          "#6366f1",
  Bills:         "#10b981",
  Entertainment: "#f59e0b",
  Travel:        "#ef4444",
  Shopping:      "#a855f7",
  Health:        "#06b6d4",
  Salary:        "#22c55e",
  Freelance:     "#f97316",
};

// ── Available categories ──────────────────────────────────────────────────────
export const CATEGORIES = [
  "Food", "Bills", "Entertainment", "Travel",
  "Shopping", "Health", "Salary", "Freelance",
];
