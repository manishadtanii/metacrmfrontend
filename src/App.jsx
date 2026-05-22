/**
 * App.jsx — Root Application Component
 *
 * Defines the route tree:
 *  /            → DashboardLayout shell
 *    (index)    → DashboardPage
 *    /leads     → LeadsPage
 *    /settings  → SettingsPage
 */

import React from 'react';
import { Routes, Route } from 'react-router-dom';

/* Layouts */
import DashboardLayout from './layouts/DashboardLayout';

/* Pages */
import DashboardPage from './pages/DashboardPage';
import LeadsPage from './pages/LeadsPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <Routes>
      {/* All pages share the DashboardLayout shell */}
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="leads" element={<LeadsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}
