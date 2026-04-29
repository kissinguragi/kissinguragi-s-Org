import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Settings,
  LogOut,
  Hexagon,
  Car,
  Store,
  Calendar
} from 'lucide-react';
import { cn } from '../lib/utils';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'drivers', label: 'Drivers', icon: Car },
    { id: 'marketplace', label: 'Marketplace', icon: Store },
    { id: 'content', label: 'Content', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const;

  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 flex flex-col z-20">
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <Hexagon className="w-8 h-8 text-black fill-black flex-shrink-0" />
        <span className="ml-3 font-semibold text-lg tracking-tight">NexusAdmin</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <div className="mb-4 px-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          Main Menu
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "w-full flex items-center px-3 py-2.5 rounded-xl font-medium transition-colors duration-200 group",
                isActive 
                  ? "bg-black text-white" 
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              )}
            >
              <Icon className={cn(
                "w-5 h-5 mr-3 flex-shrink-0 transition-colors",
                isActive ? "text-white" : "text-gray-400 group-hover:text-gray-900"
              )} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button 
          onClick={() => onViewChange('driver_app')}
          className="w-full flex items-center justify-center px-3 py-2.5 mb-2 rounded-xl font-medium text-white bg-lime-600 hover:bg-lime-700 transition-colors"
        >
          Driver App View
        </button>
        <button 
          onClick={() => onViewChange('customer_booking')}
          className="w-full flex items-center justify-center px-3 py-2.5 mb-2 rounded-xl font-medium text-white bg-pink-500 hover:bg-pink-600 shadow-[0_0_15px_rgba(236,72,153,0.3)] transition-all"
        >
          Customer App View
        </button>
        <button className="w-full flex items-center px-3 py-2.5 rounded-xl font-medium text-gray-600 hover:bg-red-50 hover:text-red-700 transition-colors group">
          <LogOut className="w-5 h-5 mr-3 flex-shrink-0 text-gray-400 group-hover:text-red-700" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
