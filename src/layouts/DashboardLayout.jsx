/**
 * DashboardLayout.jsx — Main Application Shell
 *
 * Composes Sidebar + Topbar around the page content (<Outlet />).
 * Manages sidebar collapsed state and mobile visibility.
 */

import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import './DashboardLayout.css';

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  /* Close mobile sidebar on route change / resize */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleCollapse = () => setCollapsed((prev) => !prev);
  const toggleMobile = () => setMobileOpen((prev) => !prev);

  return (
    <div className={`layout ${collapsed ? 'layout--collapsed' : ''}`}>
      {/* Sidebar */}
      <Sidebar
        collapsed={collapsed}
        onToggle={toggleCollapse}
      />

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="layout__overlay" onClick={() => setMobileOpen(false)} />
      )}

      {/* Main content area */}
      <div className="layout__main">
        <Topbar
          onMenuClick={toggleMobile}
          notificationCount={3}
        />

        <main className="layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
