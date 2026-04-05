import { createContext, useContext, useState, useEffect } from "react";
import { MOCK_TRANSACTIONS } from "../data/mockData";
import { generateId } from "../utils/helpers";

const AppContext = createContext();

export function AppProvider({ children }) {
  // Transactions (with localStorage)
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("fd_transactions");
    return saved ? JSON.parse(saved) : MOCK_TRANSACTIONS;
  });

  // Theme
  const [theme, setTheme] = useState(
    localStorage.getItem("fd_theme") || "dark"
  );

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("fd_transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("fd_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Other states
  const [role, setRole] = useState("admin");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortField, setSortField] = useState("date");
  const [sortDir, setSortDir] = useState("desc");

  // Theme toggle
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  // Sort toggle
  const toggleSort = (field) => {
    if (sortField === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  };

  // CRUD
  const addTransaction = (data) => {
    const newTx = {
      ...data,
      id: generateId(),
      amount: Number(data.amount),
    };
    setTransactions([newTx, ...transactions]);
  };

  const updateTransaction = (id, data) => {
    const updated = transactions.map((t) =>
      t.id === id ? { ...t, ...data, amount: Number(data.amount) } : t
    );
    setTransactions(updated);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const resetData = () => {
    setTransactions(MOCK_TRANSACTIONS);
  };

  // Filter + Search + Sort
  let filteredTransactions = [...transactions];

  if (filter !== "all") {
    filteredTransactions = filteredTransactions.filter(
      (t) => t.type === filter
    );
  }

  if (search.trim()) {
    const q = search.toLowerCase();
    filteredTransactions = filteredTransactions.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }

  filteredTransactions.sort((a, b) => {
    let va = a[sortField];
    let vb = b[sortField];

    if (sortField === "amount") {
      va = Number(va);
      vb = Number(vb);
    }

    if (sortField === "date") {
      va = new Date(va);
      vb = new Date(vb);
    }

    if (va < vb) return sortDir === "asc" ? -1 : 1;
    if (va > vb) return sortDir === "asc" ? 1 : -1;
    return 0;
  });

  const value = {
    transactions,
    filteredTransactions,
    role,
    search,
    filter,
    sortField,
    sortDir,
    theme,
    isAdmin: role === "admin",

    setRole,
    setSearch,
    setFilter,
    toggleSort,
    toggleTheme,

    addTransaction,
    updateTransaction,
    deleteTransaction,
    resetData,
  };

  return (
    <AppContext.Provider value={value}>{children}</AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}