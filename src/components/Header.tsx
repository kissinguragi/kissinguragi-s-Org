import React, { useState, useEffect } from 'react';
import { Search, Bell, Menu, Sun, Moon } from 'lucide-react';
import { ViewState } from '../types';

interface HeaderProps {
  currentView: ViewState;
  onMobileMenuToggle: () => void;
}

export function Header({ currentView, onMobileMenuToggle }: HeaderProps) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check initial state
    const savedMode = localStorage.getItem('theme');
    if (savedMode === 'dark' || (!savedMode && document.documentElement.classList.contains('dark'))) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const titles: Record<ViewState, string> = {
    dashboard: 'Overview',
    bookings: 'Bookings',
    users: 'User Management',
    drivers: 'Driver Management',
    marketplace: 'Marketplace',
    content: 'Content Repository',
    settings: 'System Settings',
    customer_booking: '', // Rendered as standalone, so we don't display a header here
    driver_app: '', // Rendered as standalone
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 z-10 sticky top-0">
      <div className="flex items-center flex-1">
        <button 
          onClick={onMobileMenuToggle}
          className="mr-4 text-gray-500 hover:text-gray-900 lg:hidden"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-semibold text-gray-900 tracking-tight hidden sm:block">
          {titles[currentView]}
        </h1>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search resources..."
            className="w-64 pl-9 pr-4 py-2 border border-gray-200 rounded-full text-sm bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
          />
        </div>
        
        <button 
          onClick={toggleDarkMode}
          className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-100"
          title="Toggle dark mode"
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        
        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-100">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="h-8 w-8 rounded-full border border-gray-200 overflow-hidden cursor-pointer">
          <img 
            src="https://api.dicebear.com/7.x/notionists/svg?seed=admin&backgroundColor=e5e7eb" 
            alt="Admin User" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}
