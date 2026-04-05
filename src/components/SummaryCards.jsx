import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { computeStats, formatCurrency } from '../utils/helpers';

function Card({ label, value, icon, iconBg, valueClass }) {
  return (
    <div className="summary-card">
      <div className="summary-card-top">
        <span className="summary-card-label">{label}</span>
        <span className="summary-card-icon" style={{ background: iconBg }}>
          {icon}
        </span>
      </div>
      <div className={`summary-card-value ${valueClass}`}>{value}</div>
    </div>
  );
}

export default function SummaryCards() {
  const { transactions } = useApp();
  const { income, expenses, balance } = useMemo(
    () => computeStats(transactions),
    [transactions]
  );

  return (
    <div className="summary-grid">
      <Card
        label="Total Balance"
        value={formatCurrency(balance)}
        icon="💳"
        iconBg="rgba(99,102,241,0.15)"
        valueClass=""
      />
      <Card
        label="Total Income"
        value={formatCurrency(income)}
        icon="📈"
        iconBg="rgba(16,185,129,0.15)"
        valueClass="income"
      />
      <Card
        label="Total Expenses"
        value={formatCurrency(expenses)}
        icon="📉"
        iconBg="rgba(239,68,68,0.15)"
        valueClass="expense"
      />
    </div>
  );
}
