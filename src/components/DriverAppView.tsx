import React, { useState } from 'react';
import { MapPin, Navigation, Clock, CreditCard, ArrowLeft, Car, Home, Search, ChevronRight, User, Sparkles, Send, Bot, Gift, Phone, ShieldCheck, Briefcase, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface DriverAppViewProps {
  onBackToAdmin: () => void;
}

export function DriverAppView({ onBackToAdmin }: DriverAppViewProps) {
  const [activeTab, setActiveTab] = useState<'jobs' | 'profile'>('jobs');
  const [selectedJob, setSelectedJob] = useState<string | null>(null);

  const mockJobs = [
    {
      id: 'J-2001',
      customer: 'James Tan',
      pickup: 'Marina Bay Sands',
      dropoff: 'Changi Airport T3',
      time: '14:30',
      status: 'upcoming',
      price: 24.50,
      distance: '18km'
    },
    {
      id: 'J-2002',
      customer: 'Sarah Lee',
      pickup: 'ION Orchard',
      dropoff: 'Sentosa Cove',
      time: '15:45',
      status: 'upcoming',
      price: 18.20,
      distance: '12km'
    },
    {
       id: 'J-2000',
       customer: 'Wei Ting',
       pickup: 'Raffles Place',
       dropoff: 'Ang Mo Kio Ave 3',
       time: '13:00',
       status: 'completed',
       price: 15.00,
       distance: '10km'
    }
  ];

  const driverProfile = {
    name: 'Kenji Wong',
    rating: 4.9,
    trips: 1240,
    vehicle: 'Toyota Alphard',
    plate: 'SMB 8888 K',
    colour: 'Pearl White',
    transmission: 'Auto',
    earnings: '$450.20'
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col font-sans relative">
      {/* Dev-only back button */}
      <button 
        onClick={onBackToAdmin}
        className="fixed top-4 right-4 z-50 bg-zinc-800 text-lime-400 px-4 py-2 rounded-full text-sm font-medium shadow-[0_0_15px_rgba(163,230,53,0.3)] hover:bg-zinc-700 transition-colors"
      >
        Exit Driver App
      </button>

      {/* Mobile App Container */}
      <div className="flex-1 w-full max-w-md mx-auto bg-zinc-900 shadow-[0_0_40px_rgba(0,0,0,0.5)] relative overflow-hidden flex flex-col">
        
        {activeTab === 'jobs' && !selectedJob && (
          <div className="flex-1 flex flex-col pt-8 pb-4 px-4 overflow-y-auto">
            <h1 className="text-3xl font-bold text-white mb-6 px-2 flex items-center">
              Assigned Jobs <span className="ml-3 text-sm font-normal text-lime-400 bg-lime-400/10 px-2 py-0.5 rounded-full border border-lime-400/20">Active</span>
            </h1>

            <div className="space-y-4">
              {mockJobs.map((job) => (
                <div 
                  key={job.id}
                  onClick={() => job.status === 'upcoming' && setSelectedJob(job.id)}
                  className={cn(
                    "bg-zinc-800/50 rounded-2xl p-4 border transition-all cursor-pointer",
                    job.status === 'upcoming' ? "border-zinc-800 hover:border-lime-400/50" : "border-zinc-800/50 opacity-60"
                  )}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">JobID: {job.id}</p>
                      <h3 className="text-white font-bold text-lg">{job.customer}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-lime-400 font-bold text-lg">${job.price.toFixed(2)}</p>
                      <p className="text-zinc-500 text-xs">{job.time}</p>
                    </div>
                  </div>

                  <div className="space-y-3 relative">
                    <div className="absolute left-2.5 top-3 bottom-3 w-0.5 bg-zinc-700"></div>
                    <div className="flex items-center text-sm relative z-10">
                      <div className="w-5 h-5 rounded-full bg-lime-400/20 border border-lime-400/30 flex items-center justify-center mr-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-lime-400"></div>
                      </div>
                      <span className="text-zinc-300">{job.pickup}</span>
                    </div>
                    <div className="flex items-center text-sm relative z-10">
                      <div className="w-5 h-5 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center mr-3">
                        <MapPin className="w-3 h-3 text-zinc-500" />
                      </div>
                      <span className="text-zinc-300">{job.dropoff}</span>
                    </div>
                  </div>

                  {job.status === 'upcoming' && (
                    <div className="mt-4 flex items-center justify-between pt-4 border-t border-zinc-700/50">
                       <span className="text-xs text-zinc-500 flex items-center">
                         <Navigation className="w-3 h-3 mr-1" /> {job.distance}
                       </span>
                       <ChevronRight className="w-5 h-5 text-lime-400" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedJob && (
          <div className="flex-1 flex flex-col overflow-y-auto">
            <div className="h-48 bg-zinc-800 relative border-b border-zinc-700">
              <img src="https://api.dicebear.com/7.x/shapes/svg?seed=drivermap&backgroundColor=18181b" alt="Job Map" className="w-full h-full object-cover opacity-50 contrast-125" />
              <button 
                onClick={() => setSelectedJob(null)}
                className="absolute top-4 left-4 w-10 h-10 bg-zinc-900 border border-zinc-700 rounded-full shadow-md flex items-center justify-center text-lime-400 hover:bg-zinc-800 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="absolute top-1/2 left-1/4 right-1/4 h-1 bg-lime-400/80 rounded-full transform -translate-y-1/2 -rotate-12 drop-shadow-[0_0_5px_rgba(163,230,53,0.8)]"></div>
            </div>

            <div className="flex-1 bg-zinc-900 rounded-t-3xl -mt-6 relative z-10 p-6 flex flex-col border-t border-zinc-800">
               <div className="w-12 h-1 bg-zinc-700 rounded-full mx-auto mb-6 shrink-0"></div>
               
               <div className="flex justify-between items-start mb-8">
                 <div>
                   <h2 className="text-2xl font-bold text-white mb-1">Job Details</h2>
                   <p className="text-zinc-500">Scheduled for {mockJobs.find(j => j.id === selectedJob)?.time}</p>
                 </div>
                 <div className="w-12 h-12 rounded-full bg-lime-400/10 border border-lime-400/20 flex items-center justify-center">
                   <Phone className="w-6 h-6 text-lime-400" />
                 </div>
               </div>

               <div className="bg-zinc-800/30 rounded-2xl p-4 border border-zinc-800 mb-8 space-y-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Pickup</span>
                    <span className="text-white font-medium">{mockJobs.find(j => j.id === selectedJob)?.pickup}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Dropoff</span>
                    <span className="text-white font-medium">{mockJobs.find(j => j.id === selectedJob)?.dropoff}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Customer</span>
                    <span className="text-white font-medium">{mockJobs.find(j => j.id === selectedJob)?.customer}</span>
                  </div>
               </div>

               <div className="mt-auto space-y-3">
                 <button className="w-full py-4 bg-lime-400 text-black font-bold rounded-xl shadow-[0_0_20px_rgba(163,230,53,0.3)] hover:scale-[1.02] transition-transform">
                   Start Job
                 </button>
                 <button className="w-full py-4 bg-zinc-800 text-zinc-400 font-bold rounded-xl hover:bg-zinc-700 transition-colors">
                   Decline Job
                 </button>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="flex-1 flex flex-col pt-8 pb-4 px-4 overflow-y-auto">
            <h1 className="text-3xl font-bold text-white mb-6 px-2 text-center">My Driver Profile</h1>
            
            <div className="flex flex-col items-center mb-8">
              <div className="w-24 h-24 rounded-full bg-zinc-800 border-2 border-lime-400 overflow-hidden shadow-[0_0_20px_rgba(163,230,53,0.3)] mb-4">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=driver&backgroundColor=27272a" alt="Driver Avatar" className="w-full h-full object-cover" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">{driverProfile.name}</h2>
              <div className="flex items-center space-x-2">
                <div className="flex items-center bg-lime-400/10 px-2 py-0.5 rounded text-lime-400 text-xs border border-lime-400/20 font-bold">
                  ★ {driverProfile.rating}
                </div>
                <span className="text-zinc-500 text-xs">{driverProfile.trips} Trips</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
               <div className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-800 text-center">
                 <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Today's Earnings</p>
                 <p className="text-xl font-bold text-lime-400">{driverProfile.earnings}</p>
               </div>
               <div className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-800 text-center">
                 <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Status</p>
                 <p className="text-xl font-bold text-lime-400">Online</p>
               </div>
            </div>

            <div className="space-y-4">
              <div className="bg-zinc-800/50 rounded-2xl p-4 border border-zinc-800">
                <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Vehicle Information</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Model</span>
                    <span className="text-white font-medium">{driverProfile.vehicle}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Plate</span>
                    <span className="text-white font-medium">{driverProfile.plate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Transmission</span>
                    <span className="text-white font-medium">{driverProfile.transmission}</span>
                  </div>
                </div>
              </div>
              
              <button className="w-full py-4 bg-zinc-800 text-red-400 font-bold rounded-xl border border-red-400/20 hover:bg-red-400/5 transition-colors">
                Go Offline
              </button>
            </div>
          </div>
        )}

        {/* Bottom Navigation */}
        {!selectedJob && (
          <div className="bg-zinc-950 border-t border-zinc-900 flex justify-around items-center pt-3 pb-6 px-2 shrink-0">
            <button 
              onClick={() => setActiveTab('jobs')}
              className={cn("flex flex-col items-center justify-center transition-colors", activeTab === 'jobs' ? 'text-lime-400 drop-shadow-[0_0_5px_rgba(163,230,53,0.5)]' : 'text-zinc-500 hover:text-zinc-300')}
            >
              <Briefcase className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium">Jobs</span>
            </button>
            <button 
              onClick={() => setActiveTab('profile')}
              className={cn("flex flex-col items-center justify-center transition-colors", activeTab === 'profile' ? 'text-lime-400 drop-shadow-[0_0_5px_rgba(163,230,53,0.5)]' : 'text-zinc-500 hover:text-zinc-300')}
            >
              <User className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium">Profile</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
