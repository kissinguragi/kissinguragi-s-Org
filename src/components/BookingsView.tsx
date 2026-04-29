import React, { useState } from 'react';
import { Booking } from '../types';
import { Calendar, Clock, MapPin, Search, User, Car, DollarSign, X, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../lib/utils';

const INITIAL_BOOKINGS: Booking[] = [
  { 
    id: 'B-1001', 
    customerName: 'Alice Smith', 
    origin: 'Marina Bay Sands, 10 Bayfront Ave', 
    destination: 'Changi Airport Terminal 3', 
    time: new Date(Date.now() + 3600000).toISOString(), 
    status: 'confirmed', 
    driverId: '1', 
    driverName: 'Robert Chen', 
    price: 45.00 
  },
  { 
    id: 'B-1002', 
    customerName: 'Bob Jones', 
    origin: 'Orchard Road, ION Orchard', 
    destination: 'Sentosa Island, Resort World', 
    time: new Date(Date.now() + 7200000).toISOString(), 
    status: 'pending', 
    price: 35.50 
  },
  { 
    id: 'B-1003', 
    customerName: 'Charlie Brown', 
    origin: 'Raffles Place, Republic Plaza', 
    destination: 'Singapore Botanic Gardens', 
    time: new Date(Date.now() - 3600000).toISOString(), 
    status: 'completed', 
    driverId: '2', 
    driverName: 'Sarah Miller', 
    price: 20.00 
  },
  { 
    id: 'B-1004', 
    customerName: 'Diana Prince', 
    origin: 'Woodlands Checkpoint', 
    destination: 'Jurong East MRT Station', 
    time: new Date(Date.now() + 86400000).toISOString(), 
    status: 'in-progress', 
    driverId: '3', 
    driverName: 'James Wilson', 
    price: 65.00 
  },
];

export function BookingsView() {
  const [bookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);

  const filteredBookings = bookings.filter(booking => 
    booking.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedBooking = bookings.find(b => b.id === selectedBookingId);

  const getStatusColor = (status: Booking['status']) => {
    switch (status) {
      case 'pending': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'confirmed': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'in-progress': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'completed': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'cancelled': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getStatusDotColor = (status: Booking['status']) => {
    switch (status) {
      case 'pending': return 'bg-amber-500';
      case 'confirmed': return 'bg-blue-500';
      case 'in-progress': return 'bg-purple-500';
      case 'completed': return 'bg-emerald-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full min-h-[600px] relative">
      <div className="p-6 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 tracking-tight">Bookings</h2>
          <p className="text-sm text-gray-500">Manage customer bookings and trip schedules.</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search bookings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
          </div>
          <button className="flex items-center justify-center px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors">
            New Booking
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Bookings List */}
        <div className={cn(
          "flex-1 overflow-y-auto border-r border-gray-200 transition-all duration-300",
          selectedBookingId ? "hidden lg:block lg:w-1/2 lg:flex-none" : "w-full"
        )}>
          {filteredBookings.length === 0 ? (
            <div className="p-12 text-center text-gray-500 flex flex-col items-center justify-center h-full">
              <Calendar className="w-12 h-12 text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-1">No bookings found</h3>
              <p className="text-sm">Try adjusting your search query.</p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-100">
              {filteredBookings.map((booking) => (
                <li 
                  key={booking.id} 
                  onClick={() => setSelectedBookingId(booking.id)}
                  className={cn(
                    "p-4 hover:bg-gray-50 cursor-pointer transition-colors group",
                    selectedBookingId === booking.id && "bg-gray-50 ring-1 ring-inset ring-gray-200"
                  )}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-gray-900">{booking.id}</span>
                      <span className={cn(
                        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border",
                        getStatusColor(booking.status)
                      )}>
                        <span className={cn("w-1.5 h-1.5 rounded-full mr-1.5", getStatusDotColor(booking.status))}></span>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-gray-900">${booking.price.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <User className="w-4 h-4 mr-2 text-gray-400 flex-shrink-0" />
                    <span className="truncate">{booking.customerName}</span>
                  </div>

                  <div className="flex items-center text-sm text-gray-500 mb-1">
                    <Clock className="w-4 h-4 mr-2 text-gray-400 flex-shrink-0" />
                    {format(new Date(booking.time), 'MMM d, yyyy • h:mm a')}
                  </div>

                  <div className="flex items-center text-sm text-gray-500">
                    <MapPin className="w-4 h-4 mr-2 text-gray-400 flex-shrink-0" />
                    <span className="truncate">{booking.origin} <ChevronRight className="inline w-3 h-3 mx-1"/> {booking.destination}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Booking Details Pane */}
        {selectedBooking && (
          <div className={cn(
            "fixed inset-y-0 right-0 w-full lg:w-1/2 bg-white lg:static lg:block border-l border-gray-200 z-30 lg:z-auto overflow-y-auto transform transition-transform duration-300",
            selectedBookingId ? "translate-x-0" : "translate-x-full lg:translate-x-0"
          )}>
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{selectedBooking.id}</h3>
                    <span className={cn(
                      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
                      getStatusColor(selectedBooking.status)
                    )}>
                      <span className={cn("w-1.5 h-1.5 rounded-full mr-1.5", getStatusDotColor(selectedBooking.status))}></span>
                      {selectedBooking.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">
                    Created {format(new Date(selectedBooking.time), 'MMM d, yyyy')}
                  </p>
                </div>
                <button 
                  onClick={() => setSelectedBookingId(null)}
                  className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors lg:hidden"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Route Info */}
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 relative">
                  <div className="absolute left-[33px] top-[40px] bottom-[40px] w-0.5 bg-gray-200"></div>
                  
                  <div className="flex items-start mb-6 relative z-10">
                    <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0 mt-0.5 border-4 border-gray-50">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div className="ml-4 flex-1">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Pickup</p>
                      <p className="text-gray-900 font-medium">{selectedBooking.origin}</p>
                    </div>
                  </div>

                  <div className="flex items-start relative z-10">
                    <div className="w-8 h-8 rounded-full bg-white border-2 border-black flex items-center justify-center flex-shrink-0 mt-0.5 ring-4 ring-gray-50">
                      <MapPin className="w-4 h-4 text-black" />
                    </div>
                    <div className="ml-4 flex-1">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Drop-off</p>
                      <p className="text-gray-900 font-medium">{selectedBooking.destination}</p>
                    </div>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-gray-100">
                    <div className="flex items-center text-sm font-medium text-gray-500 mb-2">
                      <Clock className="w-4 h-4 mr-2" /> Schedule
                    </div>
                    <p className="text-gray-900 font-medium">{format(new Date(selectedBooking.time), 'MMM d, yyyy')}</p>
                    <p className="text-gray-500 text-sm">{format(new Date(selectedBooking.time), 'h:mm a')}</p>
                  </div>
                  <div className="p-4 rounded-xl border border-gray-100">
                    <div className="flex items-center text-sm font-medium text-gray-500 mb-2">
                      <DollarSign className="w-4 h-4 mr-2" /> Fare Estimate
                    </div>
                    <p className="text-gray-900 font-medium text-lg">${selectedBooking.price.toFixed(2)}</p>
                    <p className="text-gray-500 text-sm">Paid via Credit Card</p>
                  </div>
                </div>

                {/* Customer & Driver Info */}
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Participants</h4>
                  
                  <div className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-white">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-semibold">
                        {selectedBooking.customerName.charAt(0)}
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">{selectedBooking.customerName}</p>
                        <p className="text-xs text-gray-500">Customer</p>
                      </div>
                    </div>
                    <button className="text-sm text-blue-600 font-medium hover:underline">View Profile</button>
                  </div>

                  {selectedBooking.driverName ? (
                    <div className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-white">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-semibold">
                          <Car className="w-5 h-5" />
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900">{selectedBooking.driverName}</p>
                          <p className="text-xs text-gray-500">Assigned Driver</p>
                        </div>
                      </div>
                      <button className="text-sm text-blue-600 font-medium hover:underline">Contact</button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-4 rounded-xl border border-dashed border-gray-300 bg-gray-50">
                      <div className="flex items-center text-gray-500">
                        <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center">
                          <User className="w-5 h-5 text-gray-400" />
                        </div>
                        <div className="ml-3 text-sm">
                          <p className="font-medium text-gray-700">No driver assigned</p>
                          <p className="text-xs">Awaiting acceptance</p>
                        </div>
                      </div>
                      <button className="text-sm px-3 py-1.5 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors">Assign</button>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-gray-100 flex gap-3">
                  <button className="flex-1 py-2.5 px-4 bg-black text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors text-center">
                    Edit Booking
                  </button>
                  <button className="flex-1 py-2.5 px-4 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50 transition-colors text-center">
                    Cancel Trip
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
