import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import LeadFilters from '../components/LeadFilters';
import LeadTable from '../components/LeadTable';
import LeadDetailModal from '../components/LeadDetailModal';
import { useLeads } from '../hooks/useLeads';
import { useSocket } from '../hooks/useSocket';
import './LeadsPage.css';

/**
 * Build an array of page numbers with ellipsis logic
 */
function getPageNumbers(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages = [];
  pages.push(1);

  if (current > 3) pages.push('...');

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) pages.push(i);

  if (current < total - 2) pages.push('...');

  pages.push(total);
  return pages;
}

/**
 * LeadsPage — Full leads management with filters, table, pagination, and detail modal
 */
export default function LeadsPage() {
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    dateRange: '',
    sort: 'newest',
  });
  const [page, setPage] = useState(1);
  const [selectedLead, setSelectedLead] = useState(null);

  // Fetch leads with filters + pagination
  const { data: response, isLoading, refetch } = useLeads({
    page,
    limit: 20,
    search: filters.search,
    status: filters.status,
    dateRange: filters.dateRange,
    sort: filters.sort,
  });

  const leads = response?.leads ?? [];
  const meta = response?.meta ?? {};
  const totalPages = meta.totalPages || 1;
  const totalResults = meta.total || 0;

  // Reset to page 1 when filters change
  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
    setPage(1);
  }, []);

  // Socket.io — listen for new leads in real time
  const { socket } = useSocket();

  useEffect(() => {
    if (!socket || typeof socket.on !== 'function') return;

    const handleNewLead = (lead) => {
      toast.success(`New Lead: ${lead?.name || 'Unknown'}`, {
        style: {
          background: '#1e1e2e',
          color: '#f1f1f1',
          border: '1px solid rgba(255,255,255,0.08)',
        },
        iconTheme: { primary: '#6366f1', secondary: '#fff' },
      });
      // Refetch the current page to include the new lead
      refetch();
    };

    socket.on('new-lead', handleNewLead);
    return () => socket.off('new-lead', handleNewLead);
  }, [socket, refetch]);

  return (
    <div className="leads-page">
      {/* Header */}
      <div className="leads-page__header">
        <h1 className="leads-page__title">Leads</h1>
        <span className="leads-page__count">
          {totalResults.toLocaleString()} total
        </span>
      </div>

      {/* Filters */}
      <LeadFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        totalResults={totalResults}
      />

      {/* Table */}
      <LeadTable
        leads={leads}
        loading={isLoading}
        onSelect={(lead) => setSelectedLead(lead)}
      />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="leads-page__pagination">
          <button
            className="leads-page__pagination-btn"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft size={16} />
          </button>

          {getPageNumbers(page, totalPages).map((p, i) =>
            p === '...' ? (
              <span key={`e${i}`} className="leads-page__pagination-ellipsis">…</span>
            ) : (
              <button
                key={p}
                className={`leads-page__pagination-btn${p === page ? ' leads-page__pagination-btn--active' : ''}`}
                onClick={() => setPage(p)}
              >
                {p}
              </button>
            )
          )}

          <button
            className="leads-page__pagination-btn"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {/* Detail Modal */}
      <LeadDetailModal
        lead={selectedLead}
        isOpen={!!selectedLead}
        onClose={() => setSelectedLead(null)}
      />
    </div>
  );
}
