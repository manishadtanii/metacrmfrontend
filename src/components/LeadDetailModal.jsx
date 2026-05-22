import { useState, useEffect } from 'react';
import { X, Mail, Phone, Calendar, Tag } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { useUpdateLeadStatus, useAddNote } from '../hooks/useLeads';
import './LeadDetailModal.css';

/**
 * Format a date string for display
 */
function formatDate(dateStr) {
  if (!dateStr) return '—';
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(dateStr));
  } catch {
    return dateStr;
  }
}

/**
 * LeadDetailModal — Slide-in panel showing complete lead details
 *
 * @param {object}   lead    — Lead data object
 * @param {boolean}  isOpen  — Whether the panel is visible
 * @param {function} onClose — Called when the panel should close
 */
export default function LeadDetailModal({ lead, isOpen, onClose }) {
  const [noteText, setNoteText] = useState('');
  const [selectedStatus, setSelectedStatus] = useState(lead?.status || 'new');

  const updateStatus = useUpdateLeadStatus();
  const addNote = useAddNote();

  // Sync local status state when lead changes
  useEffect(() => {
    setSelectedStatus(lead?.status || 'new');
    setNoteText('');
  }, [lead]);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  /** Handle status change */
  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setSelectedStatus(newStatus);
    if (lead?._id) {
      updateStatus.mutate({ id: lead._id, status: newStatus });
    }
  };

  /** Handle adding a note */
  const handleAddNote = () => {
    if (!noteText.trim() || !lead?._id) return;
    addNote.mutate(
      { id: lead._id, text: noteText.trim() },
      { onSuccess: () => setNoteText('') }
    );
  };

  if (!lead) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`lead-modal-backdrop${isOpen ? ' lead-modal-backdrop--open' : ''}`}
        onClick={onClose}
      />

      {/* Panel */}
      <aside className={`lead-modal${isOpen ? ' lead-modal--open' : ''}`}>
        {/* Header */}
        <div className="lead-modal__header">
          <h2 className="lead-modal__name">{lead.lead_data?.full_name || lead.name || 'Unnamed Lead'}</h2>
          <button className="lead-modal__close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="lead-modal__body">
          {/* Contact Info */}
          <div className="lead-modal__section">
            <h4 className="lead-modal__section-title">Contact Info</h4>

            <div className="lead-modal__info-row">
              <Mail />
              {(lead.lead_data?.email || lead.email) ? (
                <a href={`mailto:${lead.lead_data?.email || lead.email}`}>{lead.lead_data?.email || lead.email}</a>
              ) : (
                <span>—</span>
              )}
            </div>

            <div className="lead-modal__info-row">
              <Phone />
              {(lead.lead_data?.phone_number || lead.phone) ? (
                <a href={`tel:${lead.lead_data?.phone_number || lead.phone}`}>{lead.lead_data?.phone_number || lead.phone}</a>
              ) : (
                <span>—</span>
              )}
            </div>
          </div>

          <hr className="lead-modal__divider" />

          {/* Status */}
          <div className="lead-modal__section">
            <h4 className="lead-modal__section-title">Status</h4>
            <div className="lead-modal__status-row">
              <StatusBadge status={selectedStatus} />
              <select
                className="lead-modal__status-select"
                value={selectedStatus}
                onChange={handleStatusChange}
              >
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="qualified">Qualified</option>
                <option value="converted">Converted</option>
                <option value="lost">Lost</option>
              </select>
            </div>
          </div>

          <hr className="lead-modal__divider" />

          {/* Lead Source */}
          <div className="lead-modal__section">
            <h4 className="lead-modal__section-title">Lead Source</h4>
            <div className="lead-modal__source-grid">
              <span className="lead-modal__source-label">Form</span>
              <span className="lead-modal__source-value">
                {lead.form_name || '—'}
              </span>

              <span className="lead-modal__source-label">Campaign</span>
              <span className="lead-modal__source-value">
                {lead.campaign_name || '—'}
              </span>

              <span className="lead-modal__source-label">Ad</span>
              <span className="lead-modal__source-value">
                {lead.ad_name || '—'}
              </span>

              <span className="lead-modal__source-label">
                <Calendar size={14} style={{ verticalAlign: 'text-bottom' }} /> Received
              </span>
              <span className="lead-modal__source-value">
                {formatDate(lead.createdAt)}
              </span>
            </div>
          </div>

          <hr className="lead-modal__divider" />

          {/* Tags */}
          {lead.tags && lead.tags.length > 0 && (
            <>
              <div className="lead-modal__section">
                <h4 className="lead-modal__section-title">
                  <Tag size={12} style={{ verticalAlign: 'text-bottom', marginRight: 4 }} />
                  Tags
                </h4>
                <div className="lead-modal__tags">
                  {lead.tags.map((tag, i) => (
                    <span key={i} className="lead-modal__tag">{tag}</span>
                  ))}
                </div>
              </div>
              <hr className="lead-modal__divider" />
            </>
          )}

          {/* Notes */}
          <div className="lead-modal__section">
            <h4 className="lead-modal__section-title">Notes</h4>

            {/* Existing notes */}
            <div className="lead-modal__notes-list">
              {lead.notes && lead.notes.length > 0 ? (
                lead.notes.map((note, i) => (
                  <div key={i} className="lead-modal__note-item">
                    {note.text || note}
                    {note.createdAt && (
                      <div className="lead-modal__note-meta">
                        {formatDate(note.createdAt)}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <span className="lead-modal__note-empty">No notes yet</span>
              )}
            </div>

            {/* Add note form */}
            <div className="lead-modal__note-form">
              <textarea
                className="lead-modal__note-textarea"
                placeholder="Add a note…"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
              />
              <button
                className="lead-modal__note-btn"
                onClick={handleAddNote}
                disabled={!noteText.trim() || addNote.isPending}
              >
                {addNote.isPending ? 'Saving…' : 'Add Note'}
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
