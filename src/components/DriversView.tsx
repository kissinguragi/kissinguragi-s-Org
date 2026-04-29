import React, { useState } from 'react';
import { Driver } from '../types';
import { MoreHorizontal, Search, UserPlus, Car, MapPin, Phone, Star } from 'lucide-react';
import { cn } from '../lib/utils';

const INITIAL_DRIVERS: Driver[] = [
  { id: '1', name: 'Robert Chen', phone: '+1 (555) 123-4567', vehicle: 'Toyota Camry 2022', licensePlate: 'ABC-1234', status: 'available', rating: 4.9 },
  { id: '2', name: 'Sarah Miller', phone: '+1 (555) 987-6543', vehicle: 'Honda Accord 2021', licensePlate: 'XYZ-9876', status: 'on-trip', rating: 4.8 },
  { id: '3', name: 'James Wilson', phone: '+1 (555) 456-7890', vehicle: 'Ford Explorer 2023', licensePlate: 'LMN-4567', status: 'offline', rating: 4.6 },
  { id: '4', name: 'Emily Davis', phone: '+1 (555) 234-5678', vehicle: 'Hyundai Sonata 2020', licensePlate: 'OPQ-1234', status: 'available', rating: 4.9 },
];

export function DriversView() {
  const [drivers] = useState<Driver[]>(INITIAL_DRIVERS);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDrivers = drivers.filter(driver => 
    driver.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    driver.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
    driver.licensePlate.toLowerCase().includes(searchTerm.toLowerCase()) ||
    driver.vehicle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full min-h-[500px]">
      <div className="p-6 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 tracking-tight">Active Drivers</h2>
          <p className="text-sm text-gray-500">Manage your fleet of drivers, vehicles, and their current status.</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search drivers, vehicles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
          </div>
          <button className="flex items-center justify-center px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors">
            <UserPlus className="w-4 h-4 mr-2" />
            Add Driver
          </button>
        </div>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50/50">
              <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider">Driver</th>
              <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider">Status</th>
              <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider hidden sm:table-cell">Vehicle & Details</th>
              <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider hidden md:table-cell text-right">Rating</th>
              <th className="py-4 px-6"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredDrivers.map((driver) => (
              <tr key={driver.id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="py-4 px-6">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600 font-medium">
                      {driver.name.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <div className="font-medium text-gray-900">{driver.name}</div>
                      <div className="flex items-center text-sm text-gray-500 mt-0.5">
                        <Phone className="w-3 h-3 mr-1" />
                        {driver.phone}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className={cn(
                    "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
                    driver.status === 'available' && "bg-emerald-50 text-emerald-700 border-emerald-200",
                    driver.status === 'on-trip' && "bg-blue-50 text-blue-700 border-blue-200",
                    driver.status === 'offline' && "bg-gray-100 text-gray-600 border-gray-200"
                  )}>
                    <span className={cn(
                      "w-1.5 h-1.5 rounded-full mr-1.5",
                      driver.status === 'available' && "bg-emerald-500",
                      driver.status === 'on-trip' && "bg-blue-500",
                      driver.status === 'offline' && "bg-gray-400"
                    )}></span>
                    {driver.status === 'on-trip' ? 'On Trip' : (driver.status.charAt(0).toUpperCase() + driver.status.slice(1))}
                  </span>
                </td>
                <td className="py-4 px-6 hidden sm:table-cell">
                  <div className="flex flex-col">
                    <div className="flex items-center text-sm font-medium text-gray-900">
                      <Car className="w-3.5 h-3.5 mr-1.5 text-gray-400" />
                      {driver.vehicle}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5 uppercase tracking-wider ml-5">
                      {driver.licensePlate}
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6 hidden md:table-cell text-sm text-gray-600 text-right">
                  <div className="flex items-center justify-end font-medium">
                    {driver.rating.toFixed(1)}
                    <Star className="w-3.5 h-3.5 ml-1 text-amber-400 fill-amber-400" />
                  </div>
                </td>
                <td className="py-4 px-6 text-right">
                  <button className="p-2 text-gray-400 hover:text-gray-900 rounded-lg hover:bg-gray-100 opacity-0 group-hover:opacity-100 transition-all">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredDrivers.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            No drivers found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}
