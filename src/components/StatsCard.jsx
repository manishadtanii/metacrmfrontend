import { useEffect, useRef, useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import './StatsCard.css';

/**
 * StatsCard — Premium glass-effect statistics card
 *
 * @param {string}    title       — Card label (e.g. "Total Leads")
 * @param {string|number} value  — Displayed value (e.g. "1,234")
 * @param {React.ElementType} icon — Lucide icon component
 * @param {string}    trend       — Trend text (e.g. "+12% this week")
 * @param {boolean}   trendUp     — Whether the trend is positive
 * @param {string}    accentColor — CSS color for the accent strip
 * @param {number}    animDelay   — Stagger delay in ms for mount animation
 */
export default function StatsCard({
  title,
  value,
  icon: IconComponent,
  trend,
  trendUp = true,
  accentColor,
  animDelay = 0,
}) {
  const [shimmer, setShimmer] = useState(false);
  const prevValue = useRef(value);

  // Trigger shimmer animation when the value changes
  useEffect(() => {
    if (prevValue.current !== value && prevValue.current !== undefined) {
      setShimmer(true);
      const timer = setTimeout(() => setShimmer(false), 800);
      return () => clearTimeout(timer);
    }
    prevValue.current = value;
  }, [value]);

  return (
    <div
      className="stats-card stats-card--animate"
      style={{
        '--card-accent': accentColor,
        animationDelay: `${animDelay}ms`,
      }}
    >
      {/* Icon */}
      <div className="stats-card__icon">
        {IconComponent && <IconComponent />}
      </div>

      {/* Content */}
      <div className="stats-card__content">
        <span className="stats-card__title">{title}</span>
        <span
          className={`stats-card__value${shimmer ? ' stats-card__value--shimmer' : ''}`}
        >
          {value ?? '—'}
        </span>

        {/* Trend */}
        {trend && (
          <span
            className={`stats-card__trend ${trendUp ? 'stats-card__trend--up' : 'stats-card__trend--down'}`}
          >
            {trendUp ? <TrendingUp /> : <TrendingDown />}
            {trend}
          </span>
        )}
      </div>
    </div>
  );
}
