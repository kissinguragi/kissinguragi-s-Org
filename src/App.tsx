/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ViewState } from './types';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { UsersView } from './components/UsersView';
import { ContentView } from './components/ContentView';
import { DriversView } from './components/DriversView';
import { MarketplaceView } from './components/MarketplaceView';
import { BookingsView } from './components/BookingsView';
import { CustomerBookingView } from './components/CustomerBookingView';
import { DriverAppView } from './components/DriverAppView';

import { SettingsView } from './components/SettingsView';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If standalone app views are selected, render them
  if (currentView === 'customer_booking') {
    return <CustomerBookingView onBackToAdmin={() => setCurrentView('dashboard')} />;
  }

  if (currentView === 'driver_app') {
    return <DriverAppView onBackToAdmin={() => setCurrentView('dashboard')} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <DashboardView />;
      case 'bookings': return <BookingsView />;
      case 'users': return <UsersView />;
      case 'drivers': return <DriversView />;
      case 'marketplace': return <MarketplaceView />;
      case 'content': return <ContentView />;
      case 'settings': return <SettingsView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="admin-layout min-h-screen bg-gray-50 flex font-sans">
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-10 lg:hidden" 
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 transform lg:transform-none lg:relative z-20 transition-transform duration-300 ease-in-out
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <Sidebar currentView={currentView} onViewChange={(v) => { setCurrentView(v); setMobileMenuOpen(false); }} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <Header currentView={currentView} onMobileMenuToggle={() => setMobileMenuOpen(true)} />
        
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto h-full pb-10">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
}
