/**
 * Topbar.jsx — Top Navigation Bar
 *
 * Features:
 *  - Dynamic page title based on current route
 *  - Search input with keyboard shortcut hint
 *  - Notification bell with unread badge
 *  - Mobile hamburger menu trigger
 */

import React from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Bell, Menu } from 'lucide-react';
import './Topbar.css';

/* Map pathnames to display titles */
const pageTitles = {
  '/':         'Dashboard',
  '/leads':    'Lead Management',
  '/settings': 'Settings',
};

export default function Topbar({ onMenuClick, notificationCount = 0 }) {
  const { pathname } = useLocation();

  /* Resolve the page title from the current path */
  const title = pageTitles[pathname] || 'MetaCRM';

  return (
    <header className="topbar">
      {/* ── Left: hamburger + title ── */}
      <div className="topbar__left">
        <button
          className="topbar__menu-btn"
          onClick={onMenuClick}
          aria-label="Toggle menu"
        >
          <Menu size={20} />
        </button>
        <h1 className="topbar__title">{title}</h1>
      </div>

      {/* ── Center: search ── */}
      <div className="topbar__search">
        <Search className="topbar__search-icon" />
        <input
          className="topbar__search-input"
          type="text"
          placeholder="Search leads, contacts…"
          aria-label="Search"
        />
        <span className="topbar__search-kbd">⌘K</span>
      </div>

      {/* ── Right: actions ── */}
      <div className="topbar__right">
        {/* Notification bell */}
        <button className="topbar__icon-btn" aria-label="Notifications">
          <Bell />
          {notificationCount > 0 && (
            <span className="topbar__badge">
              {notificationCount > 9 ? '9+' : notificationCount}
            </span>
          )}
        </button>

        <div className="topbar__divider" />

        {/* User button */}
        <button className="topbar__user-btn" aria-label="User menu">
          <div className="topbar__user-avatar">A</div>
          <span className="topbar__user-name">Admin</span>
        </button>
      </div>
    </header>
  );
}
