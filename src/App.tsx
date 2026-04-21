/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import BinMap from './components/BinMap';
import Analytics from './components/Analytics';
import BinManagement from './components/BinManagement';
import AlertCenter from './components/AlertCenter';
import Reports from './components/Reports';
import CitizenFeedback from './components/CitizenFeedback';
import NotificationSettings from './components/NotificationSettings';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'map':
        return <BinMap />;
      case 'analytics':
        return <Analytics />;
      case 'reports':
        return <Reports />;
      case 'bins':
        return <BinManagement />;
      case 'feedback':
        return <CitizenFeedback />;
      case 'alerts':
        return <AlertCenter />;
      case 'settings':
        return <NotificationSettings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}
