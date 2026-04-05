import { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../context/AppContext';
import { computeStats, formatCurrency } from '../utils/helpers';
import { CATEGORY_COLORS } from '../data/mockData';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border-2)',
      borderRadius: 8, padding: '8px 14px',
    }}>
      <p style={{ color: 'var(--text-3)', fontSize: 12, marginBottom: 4 }}>{d.name}</p>
      <p style={{ color: CATEGORY_COLORS[d.name] || '#888', fontWeight: 700, fontSize: 15 }}>
        {formatCurrency(d.value)}
      </p>
    </div>
  );
};

export default function ExpensesPieChart() {
  const { transactions } = useApp();
  const { expensesByCategory } = useMemo(() => computeStats(transactions), [transactions]);

  return (
    <div className="card" style={{ flex: 1, minWidth: 0 }}>
      <h3 className="card-title">Expenses by Category</h3>

      {expensesByCategory.length === 0 ? (
        <div className="empty-state" style={{ padding: '32px 0' }}>
          <span className="empty-icon">📊</span>
          <p className="empty-title">No expense data</p>
        </div>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ flexShrink: 0 }}>
            <ResponsiveContainer width={155} height={155}>
              <PieChart>
                <Pie
                  data={expensesByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={46}
                  outerRadius={72}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {expensesByCategory.map((entry, i) => (
                    <Cell key={i} fill={CATEGORY_COLORS[entry.name] || '#888'} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="donut-legend">
            {expensesByCategory.map((item, i) => (
              <div key={i} className="legend-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span
                    className="legend-dot"
                    style={{ background: CATEGORY_COLORS[item.name] || '#888' }}
                  />
                  <span className="legend-name">{item.name}</span>
                </div>
                <span className="legend-value">{formatCurrency(item.value)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
