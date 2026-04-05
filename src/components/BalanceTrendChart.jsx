import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';
import { BALANCE_TREND } from '../data/mockData';
import { formatCurrency } from '../utils/helpers';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-2)',
      borderRadius: 8,
      padding: '8px 14px',
    }}>
      <p style={{ color: 'var(--text-3)', fontSize: 12, marginBottom: 4 }}>{label}</p>
      <p style={{ color: '#6366f1', fontWeight: 700, fontSize: 15 }}>
        {formatCurrency(payload[0].value)}
      </p>
    </div>
  );
};

export default function BalanceTrendChart() {
  return (
    <div className="card" style={{ flex: '1.4', minWidth: 0 }}>
      <h3 className="card-title">Balance Trend</h3>
      <ResponsiveContainer width="100%" height={210}>
        <LineChart data={BALANCE_TREND} margin={{ top: 5, right: 16, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis
            dataKey="month"
            tick={{ fill: 'var(--text-3)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: 'var(--text-3)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${v / 1000}k`}
            width={48}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="balance"
            stroke="#6366f1"
            strokeWidth={2.5}
            dot={{ r: 4, fill: '#6366f1', strokeWidth: 0 }}
            activeDot={{ r: 6, fill: '#8b5cf6' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
