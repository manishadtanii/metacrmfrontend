import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { BarChart3 } from 'lucide-react';
import { useLeadChart } from '../hooks/useLeads';
import { Spinner } from './Loader';
import './LeadChart.css';

/**
 * Custom tooltip styled to match the dark theme
 */
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="lead-chart-tooltip">
      <div className="lead-chart-tooltip__label">{label}</div>
      <div className="lead-chart-tooltip__value">
        {payload[0].value} lead{payload[0].value !== 1 ? 's' : ''}
      </div>
    </div>
  );
}

/**
 * LeadChart — Area chart showing leads per day over the last 30 days
 */
export default function LeadChart() {
  const { data: rawChartData, isLoading } = useLeadChart();
  const chartData = Array.isArray(rawChartData) ? rawChartData : [];

  return (
    <div className="lead-chart">
      {/* Header */}
      <div className="lead-chart__header">
        <h3 className="lead-chart__title">Lead Activity</h3>
        <p className="lead-chart__subtitle">Last 30 days</p>
      </div>

      {/* Body */}
      <div className="lead-chart__body">
        {isLoading ? (
          <div className="lead-chart__empty">
            <Spinner />
          </div>
        ) : !chartData || chartData.length === 0 ? (
          /* Empty state */
          <div className="lead-chart__empty">
            <BarChart3 size={48} className="lead-chart__empty-icon" />
            <span className="lead-chart__empty-text">
              No lead activity data yet
            </span>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={280} minWidth={0}>
            <AreaChart
              data={chartData}
              margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
            >
              <defs>
                <linearGradient id="leadGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.04)"
                vertical={false}
              />

              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.35)' }}
                axisLine={false}
                tickLine={false}
                dy={8}
              />

              <YAxis
                tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.35)' }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />

              <Tooltip content={<ChartTooltip />} cursor={false} />

              <Area
                type="monotone"
                dataKey="count"
                stroke="#10b981"
                strokeWidth={2}
                fill="url(#leadGradient)"
                dot={false}
                activeDot={{
                  r: 5,
                  stroke: '#10b981',
                  strokeWidth: 2,
                  fill: '#022c22',
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
