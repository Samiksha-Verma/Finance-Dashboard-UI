import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { computeStats, formatCurrency } from '../utils/helpers';

export default function InsightsSection() {
  const { transactions } = useApp();
  const { topCategory, monthlyChangePct, thisMonthExp, lastMonthExp } = useMemo(
    () => computeStats(transactions),
    [transactions]
  );

  const pctNum = Number(monthlyChangePct);
  const pctColor = pctNum < 0 ? 'var(--green)' : 'var(--red)';
  const pctLabel = pctNum < 0 ? 'less than last month ✅' : 'more than last month ⚠️';

  const tip = topCategory
    ? `You spent most on ${topCategory.name} (${formatCurrency(topCategory.value)}) this month. Consider setting a monthly budget for it.`
    : 'Add some transactions to get spending insights.';

  return (
    <div className="card">
      <div className="insights-header">
        <span style={{ fontSize: 18 }}>💡</span>
        <h3 className="card-title" style={{ margin: 0 }}>Insights</h3>
      </div>

      <div className="insights-grid">
        {/* Top Category */}
        <div className="insight-box">
          <p className="insight-label" style={{ color: 'var(--yellow)' }}>⭐ Top Spending Category</p>
          {topCategory ? (
            <>
              <p className="insight-value">{topCategory.name}</p>
              <p className="insight-sub">{formatCurrency(topCategory.value)} spent</p>
            </>
          ) : (
            <p className="insight-sub">No expense data</p>
          )}
        </div>

        {/* Monthly Change */}
        <div className="insight-box">
          <p className="insight-label" style={{ color: 'var(--green)' }}>📊 Monthly Expense Change</p>
          {lastMonthExp > 0 ? (
            <>
              <p className="insight-value" style={{ color: pctColor }}>
                {pctNum > 0 ? '+' : ''}{monthlyChangePct}%
              </p>
              <p className="insight-sub">{pctLabel}</p>
            </>
          ) : (
            <>
              <p className="insight-value">{formatCurrency(thisMonthExp)}</p>
              <p className="insight-sub">This month (no prev. data)</p>
            </>
          )}
        </div>

        {/* Tip */}
        <div className="insight-box">
          <p className="insight-label" style={{ color: 'var(--accent)' }}>💡 Tip</p>
          <p className="insight-tip">{tip}</p>
        </div>
      </div>
    </div>
  );
}
