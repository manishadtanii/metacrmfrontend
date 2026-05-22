/**
 * Sidebar.jsx — Collapsible Navigation Sidebar
 *
 * Features:
 *  - Gradient logo branding
 *  - NavLink active-state highlighting with glow
 *  - Collapse / expand toggle with smooth animation
 *  - User avatar placeholder in footer
 */

import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Settings,
  ChevronLeft,
  Zap,
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { to: '/',         icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/leads',    icon: Users,           label: 'Leads' },
  { to: '/settings', icon: Settings,        label: 'Settings' },
];

export default function Sidebar({ collapsed, onToggle }) {
  const cls = `sidebar ${collapsed ? 'sidebar--collapsed' : ''}`;

  return (
    <aside className={cls}>
      {/* ── Logo ── */}
      <div className="sidebar__logo">
        <div className="sidebar__logo-icon">
          <Zap />
        </div>
        <span className="sidebar__logo-text">MetaCRM</span>
      </div>

      {/* ── Nav links ── */}
      <nav className="sidebar__nav">
        <span className="sidebar__section-label">Menu</span>

        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'active' : ''}`
            }
          >
            <Icon />
            <span className="sidebar__link-label">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* ── Footer ── */}
      <div className="sidebar__footer">
        {/* User avatar */}
        <div className="sidebar__user">
          <div className="sidebar__avatar">A</div>
          <div className="sidebar__user-info">
            <div className="sidebar__user-name">Admin User</div>
            <div className="sidebar__user-role">Sales Manager</div>
          </div>
        </div>

        {/* Collapse toggle */}
        <button
          className="sidebar__toggle"
          onClick={onToggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <ChevronLeft />
        </button>
      </div>
    </aside>
  );
}
