import React, { useState } from 'react';
import { Save, Clock, Info } from 'lucide-react';
import { cn } from '../lib/utils';

export function SettingsView() {
  const [activeTab, setActiveTab] = useState<'pricing' | 'general' | 'notifications'>('pricing');

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden flex-shrink-0 transition-colors">
        <div className="flex overflow-x-auto border-b border-gray-200 dark:border-gray-700 hide-scrollbar">
          <button
            onClick={() => setActiveTab('pricing')}
            className={cn(
              "px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors",
              activeTab === 'pricing'
                ? "border-black dark:border-white text-gray-900 dark:text-white"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            )}
          >
            Pricing & Services
          </button>
          <button
            onClick={() => setActiveTab('general')}
            className={cn(
              "px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors",
              activeTab === 'general'
                ? "border-black dark:border-white text-gray-900 dark:text-white"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            )}
          >
            General Configuration
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={cn(
              "px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors",
              activeTab === 'notifications'
                ? "border-black dark:border-white text-gray-900 dark:text-white"
                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            )}
          >
            Notifications
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {activeTab === 'pricing' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden transition-colors">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Services Pricing</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Configure base rates for different time slots</p>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Drive Home Service */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 dark:text-white flex items-center border-b border-gray-100 dark:border-gray-700 pb-2">
                    Drive Home Service
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <Clock className="w-4 h-4 mr-2" />
                        7:00 AM - 9:00 PM
                      </div>
                      <div className="flex items-center">
                        <span className="text-gray-500 dark:text-gray-400 mr-2">$</span>
                        <input type="number" defaultValue="48" className="w-20 px-3 py-1 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white bg-transparent text-gray-900 dark:text-white" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <Clock className="w-4 h-4 mr-2" />
                        9:01 PM - 2:59 AM
                      </div>
                      <div className="flex items-center">
                        <span className="text-gray-500 dark:text-gray-400 mr-2">$</span>
                        <input type="number" defaultValue="58" className="w-20 px-3 py-1 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white bg-transparent text-gray-900 dark:text-white" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Airport Valet Service */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 dark:text-white flex items-center border-b border-gray-100 dark:border-gray-700 pb-2">
                    Airport Valet Service
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <Clock className="w-4 h-4 mr-2" />
                        7:00 AM - 9:00 PM
                      </div>
                      <div className="flex items-center">
                        <span className="text-gray-500 dark:text-gray-400 mr-2">$</span>
                        <input type="number" defaultValue="48" className="w-20 px-3 py-1 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white bg-transparent text-gray-900 dark:text-white" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <Clock className="w-4 h-4 mr-2" />
                        9:01 PM - 6:59 AM
                      </div>
                      <div className="flex items-center">
                        <span className="text-gray-500 dark:text-gray-400 mr-2">$</span>
                        <input type="number" defaultValue="58" className="w-20 px-3 py-1 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white bg-transparent text-gray-900 dark:text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden transition-colors">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Additional Fees & Charges</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Configure cancellation and waiting fees</p>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Waiting Fee</label>
                    <div className="flex items-center">
                      <span className="text-gray-500 dark:text-gray-400 mr-2">$</span>
                      <input type="number" defaultValue="12" className="w-20 px-3 py-1 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white bg-transparent text-gray-900 dark:text-white" />
                      <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">/ 15 mins block</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                    <Info className="w-3 h-3 mr-1" /> Applied once driver is waiting at location
                  </p>
                </div>

                <div className="border-t border-gray-100 dark:border-gray-700 pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Cancellation Fee</label>
                    <div className="flex items-center">
                      <span className="text-gray-500 dark:text-gray-400 mr-2">$</span>
                      <input type="number" defaultValue="28" className="w-20 px-3 py-1 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white bg-transparent text-gray-900 dark:text-white" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                    <Info className="w-3 h-3 mr-1" /> Applied once driver is enroute to pickup point
                  </p>
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 border-t border-gray-200 dark:border-gray-700 flex justify-end">
                <button className="flex items-center justify-center px-6 py-2.5 bg-black dark:bg-white text-white dark:text-black text-sm font-medium rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors shadow-sm">
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'general' && (
          <div className="p-12 text-center text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
            General configuration settings will go here.
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="p-12 text-center text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
            Notification configuration settings will go here.
          </div>
        )}
      </div>
    </div>
  );
}
