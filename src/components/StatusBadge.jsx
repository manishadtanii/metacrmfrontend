import './StatusBadge.css';

/**
 * StatusBadge — Colored pill badge for lead status
 *
 * @param {string} status — One of: new, contacted, qualified, converted, lost
 */

const LABELS = {
  new: 'New',
  contacted: 'Contacted',
  qualified: 'Qualified',
  converted: 'Converted',
  lost: 'Lost',
};

export default function StatusBadge({ status }) {
  const key = (status || '').toLowerCase();
  const label = LABELS[key] || status || 'Unknown';

  return (
    <span className={`status-badge status-badge--${key}`}>
      <span className="status-badge__dot" />
      {label}
    </span>
  );
}
