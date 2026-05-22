import { useState, useEffect, useCallback } from 'react';
import { Search } from 'lucide-react';
import './LeadFilters.css';

/**
 * LeadFilters — Filter / search bar above the lead table
 *
 * @param {object}   filters        — Current filter state { search, status, dateRange, sort }
 * @param {function} onFilterChange — Callback receiving updated filters
 * @param {number}   totalResults   — Total matched results for display
 */
export default function LeadFilters({ filters, onFilterChange, totalResults }) {
  const [searchTerm, setSearchTerm] = useState(filters?.search || '');

  // Debounced search — 350ms delay
  useEffect(() => {
    const timer = setTimeout(() => {
      onFilterChange?.({ ...filters, search: searchTerm });
    }, 350);
    return () => clearTimeout(timer);
  }, [searchTerm]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleChange = useCallback(
    (key, value) => {
      onFilterChange?.({ ...filters, [key]: value });
    },
    [filters, onFilterChange]
  );

  return (
    <div className="lead-filters">
      {/* Search */}
      <div className="lead-filters__search">
        <span className="lead-filters__search-icon">
          <Search />
        </span>
        <input
          type="text"
          placeholder="Search leads by name, email…"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Status filter */}
      <select
        className="lead-filters__select"
        value={filters?.status || ''}
        onChange={(e) => handleChange('status', e.target.value)}
      >
        <option value="">All Statuses</option>
        <option value="new">New</option>
        <option value="contacted">Contacted</option>
        <option value="qualified">Qualified</option>
        <option value="converted">Converted</option>
        <option value="lost">Lost</option>
      </select>

      {/* Date range */}
      <select
        className="lead-filters__select"
        value={filters?.dateRange || ''}
        onChange={(e) => handleChange('dateRange', e.target.value)}
      >
        <option value="">All Time</option>
        <option value="today">Today</option>
        <option value="7d">Last 7 Days</option>
        <option value="30d">Last 30 Days</option>
      </select>

      {/* Sort */}
      <select
        className="lead-filters__select"
        value={filters?.sort || 'newest'}
        onChange={(e) => handleChange('sort', e.target.value)}
      >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
      </select>

      {/* Results count */}
      {totalResults != null && (
        <span className="lead-filters__results">
          {totalResults.toLocaleString()} result{totalResults !== 1 ? 's' : ''}
        </span>
      )}
    </div>
  );
}
