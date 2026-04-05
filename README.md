## 🌐 Live Demo
https://finance-dashboard-ui-zeta-coral.vercel.app/


# 💳 Finance Dashboard

A modern and responsive Finance Dashboard built using React and Vite.  
It allows users to track income, expenses, and financial trends with interactive charts, role-based access, and insightful analytics.

---

## Screanshots

### Dashboard Overview
![Dashboard](./Screenshots/dashboard.png)

### Transactions Section
![Transactions](./Screenshots/Insights&Transactions.png)

### Dashboard Overview
![Dashboard](./Screenshots/dashboardinwhitetheme.png)


## 🚀 Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx           # Navbar with role switcher & theme toggle
│   ├── SummaryCards.jsx     # Total Balance, Income, Expenses cards
│   ├── BalanceTrendChart.jsx# Line chart – balance over months
│   ├── ExpensesPieChart.jsx # Donut chart – spending by category
│   ├── InsightsSection.jsx  # Top category, monthly change, tip
│   ├── TransactionsTable.jsx# Sortable, filterable transaction list
│   ├── AddEditModal.jsx     # Add / Edit transaction form (Admin only)
│   └── EmptyState.jsx       # Graceful empty/no-data UI
├── context/
│   └── AppContext.jsx       # Global state via React Context
├── data/
│   └── mockData.js          # Mock transactions & chart data
├── hooks/
│   └── useLocalStorage.js   # Persistent state hook
├── utils/
│   └── helpers.js           # formatCurrency, computeStats, exportCSV
├── App.jsx                  # Root component
├── main.jsx                 # Entry point
└── index.css                # All styles (CSS variables, responsive)
```

---

## ✅ Features

### 1. Dashboard Overview
- **3 Summary Cards** — Total Balance, Income, Expenses
- **Balance Trend** — Line chart over 7 months (recharts)
- **Expenses by Category** — Donut/pie chart with legend

### 2. Transactions Section
- Full transactions list with Date, Description, Category, Type, Amount
- **Search** — Filter by description or category name
- **Filter buttons** — All / Income / Expense
- **Sort** — Click any column header (toggle asc/desc)
- **Export CSV** — Download visible transactions

### 3. Role-Based UI
- **Admin** — Can Add, Edit, Delete transactions
- **Viewer** — Read-only view (no action buttons)
- Switch roles using the dropdown in the header

### 4. Insights Section
- Highest spending category with amount
- Monthly expense change (% vs previous month)
- Contextual tip based on spending

### 5. State Management
- **React Context API** (`AppContext`) manages all global state:
  - Transactions data
  - Filter / search / sort state
  - Selected role
  - Theme preference
- **`useLocalStorage` hook** — Transactions and theme persist across page refreshes

---

## ✨ Optional Enhancements Implemented

| Feature | Status |
|---|---|
| Dark / Light Mode | ✅ Toggle in header |
| Data Persistence | ✅ localStorage via custom hook |
| Export CSV | ✅ Exports filtered transactions |
| Animations | ✅ Card hover, modal slide-in |
| Responsive Design | ✅ Mobile, tablet, desktop |
| Empty State Handling | ✅ Shown when no data matches |
| Form Validation | ✅ Required fields + amount check |

---

## 🛠 Tech Stack

- **React 18 + Vite 5** — Fast development environment
- **Recharts** — Data visualization
- **React Context API** — State management
- **CSS Variables** — Theming & responsiveness
- **localStorage** — Persistent state

---

## 💡 Assumptions Made

- Data is mock/static; no backend required
- "Current date" is treated as April 5, 2026 for monthly comparisons
- Balance Trend chart uses static historical data (not computed from transactions) to show a realistic trend


## 🎯 Purpose

This project was built as part of a frontend assignment to demonstrate:
- UI/UX design skills
- Component-based architecture
- State management
- Data visualization