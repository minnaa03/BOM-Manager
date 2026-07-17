/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { BOMCompare } from './components/BOMCompare';
import { RiskAnalysis } from './components/RiskAnalysis';
import { ProjectManager } from './components/ProjectManager';
import { BOMItem } from './types';

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Shared state for demo/MVP
  const [mockStats] = useState({
    total: 132,
    added: 12,
    deleted: 5,
    modified: 18,
    highRisk: 4
  });

  const [mockItems] = useState<BOMItem[]>([
    { id: '1', refDes: 'U1', partNumber: 'STM32F405RGT6', manufacturer: 'STMicroelectronics', quantity: 1, description: 'MCU 32BIT 1MB FLASH 64LQFP' },
    { id: '2', refDes: 'R1', partNumber: 'RC0603FR-0710KL', manufacturer: 'Yageo', quantity: 10, description: 'RES 10K OHM 1% 1/10W 0603' },
    { id: '3', refDes: 'C1', partNumber: 'CC0603KRX7R9BB104', manufacturer: 'Yageo', quantity: 15, description: 'CAP CER 0.1UF 50V X7R 0603' },
    { id: '4', refDes: 'Q1', partNumber: 'MMBT3904', manufacturer: 'ON Semiconductor', quantity: 2, description: 'TRANS NPN 40V 0.2A SOT23' },
  ]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard stats={mockStats} />;
      case 'projects':
        return <ProjectManager />;
      case 'compare':
        return <BOMCompare />;
      case 'risk':
        return <RiskAnalysis items={mockItems} />;
      default:
        return <Dashboard stats={mockStats} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
