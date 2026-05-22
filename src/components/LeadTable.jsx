import { Inbox } from 'lucide-react';
import StatusBadge from './StatusBadge';
import './LeadTable.css';

/**
 * Format a date string nicely
 */
function formatDate(dateStr) {
  if (!dateStr) return '—';
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(dateStr));
  } catch {
    return dateStr;
  }
}

/**
 * SkeletonRows — Loading placeholder rows
 */
function SkeletonRows({ count = 5 }) {
  const widths = ['55%', '70%', '40%', '50%', '60%', '45%'];
  return Array.from({ length: count }, (_, row) => (
    <tr key={row} className="lead-table__skeleton-row">
      {widths.map((w, col) => (
        <td key={col}>
          <div className="lead-table__skeleton-bar" style={{ width: w }} />
        </td>
      ))}
    </tr>
  ));
}

/**
 * LeadTable — Premium data table for leads
 *
 * @param {Array}    leads    — Array of lead objects
 * @param {boolean}  loading  — Show skeleton placeholders
 * @param {function} onSelect — Callback when a row is clicked
 */
export default function LeadTable({ leads = [], loading = false, onSelect }) {
  return (
    <div className="lead-table-wrapper">
      <table className="lead-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Source</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {/* Loading state */}
          {loading && <SkeletonRows />}

          {/* Data rows */}
          {!loading &&
            leads.map((lead) => (
              <tr
                key={lead._id || lead.id}
                onClick={() => onSelect?.(lead)}
              >
                <td className="lead-table__name">
                  {lead.lead_data?.full_name || lead.name || '—'}
                </td>
                <td className="lead-table__email">
                  {lead.lead_data?.email || lead.email || '—'}
                </td>
                <td className="lead-table__phone">
                  {lead.lead_data?.phone_number || lead.phone || '—'}
                </td>
                <td>
                  <StatusBadge status={lead.status} />
                </td>
                <td className="lead-table__source">
                  {lead.form_name || lead.campaign_name || lead.ad_name || '—'}
                </td>
                <td className="lead-table__date">
                  {formatDate(lead.createdAt)}
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      {/* Empty state — only when not loading and no data */}
      {!loading && leads.length === 0 && (
        <div className="lead-table__empty">
          <Inbox size={48} className="lead-table__empty-icon" />
          <span className="lead-table__empty-title">No leads found</span>
          <span className="lead-table__empty-text">
            Leads from your Meta campaigns will appear here
          </span>
        </div>
      )}
    </div>
  );
}
