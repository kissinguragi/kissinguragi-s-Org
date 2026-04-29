import React, { useState } from 'react';
import { 
  Users, 
  FileText, 
  Activity, 
  ArrowUpRight,
  ArrowDownRight,
  Car,
  MapPin,
  Clock,
  CheckCircle2
} from 'lucide-react';

export function DashboardView() {
  const [activeJob, setActiveJob] = useState<number | null>(1);

  const stats = [
    { title: 'Total Users', value: '45,231', change: '+20.1%', positive: true, icon: Users },
    { title: 'Active Content', value: '1,204', change: '+12.4%', positive: true, icon: FileText },
    { title: 'System Load', value: '98.2%', change: '-4.2%', positive: false, icon: Activity },
  ];

  const activeJobs = [
    { id: 1, driver: 'Kenji Wong', status: 'En Route to Pickup', customer: 'James Tan', pickup: 'Marina Bay Sands', dropoff: 'Changi Airport T3', location: { top: '35%', left: '45%' }, eta: '5 mins' },
    { id: 2, driver: 'Sarah Lee', status: 'In Transit', customer: 'Wei Ting', pickup: 'ION Orchard', dropoff: 'Sentosa Cove', location: { top: '65%', left: '30%' }, eta: '12 mins' },
    { id: 3, driver: 'Ahmad bin Ali', status: 'Arrived', customer: 'Rachel', pickup: 'Raffles Place', dropoff: 'Woodlands', location: { top: '45%', left: '55%' }, eta: '0 mins' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm transition-colors">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl transition-colors">
                  <Icon className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                </div>
                <div className={`flex items-center text-sm font-medium ${stat.positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {stat.change}
                  {stat.positive ? <ArrowUpRight className="w-4 h-4 ml-1" /> : <ArrowDownRight className="w-4 h-4 ml-1" />}
                </div>
              </div>
              <h3 className="text-gray-500 dark:text-gray-400 font-medium text-sm mb-1">{stat.title}</h3>
              <p className="text-3xl font-semibold text-gray-900 dark:text-white tracking-tight">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col transition-colors overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center transition-colors shadow-sm z-10 bg-white/95 dark:bg-gray-800/95 backdrop-blur">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                Live Operations Map
                <span className="ml-3 flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 dark:bg-lime-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500 dark:bg-lime-500"></span>
                </span>
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Real-time driver location tracking</p>
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold rounded-full border border-green-200 dark:border-green-800/50">3 Active Jobs</span>
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-semibold rounded-full border border-blue-200 dark:border-blue-800/50">8 Drivers Online</span>
            </div>
          </div>
          
          <div className="relative flex-1 min-h-[400px]">
            {/* Google Map Embedded iframe */}
            <iframe 
              width="100%" 
              height="100%" 
              frameBorder="0" 
              scrolling="no" 
              src="https://maps.google.com/maps?q=Singapore&t=&z=12&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 dark:opacity-80 dark:invert dark:hue-rotate-180"
              title="Live Operations Map"
            ></iframe>
            
            {/* Overlay for map interaction & markers */}
            <div className="absolute inset-0 pointer-events-none">
              {activeJobs.map((job) => (
                <div 
                  key={job.id} 
                  className={`absolute ${activeJob === job.id ? 'z-20' : 'z-10'} transition-all duration-300 transform ${activeJob === job.id ? 'scale-110' : 'scale-100'}`}
                  style={{ top: job.location.top, left: job.location.left }}
                >
                  <div className="relative flex justify-center">
                    {/* Pulsing effect */}
                    <div className="absolute -inset-2 bg-pink-500 dark:bg-lime-500 rounded-full animate-ping opacity-30"></div>
                    
                    {/* Marker Pin */}
                    <div className="w-8 h-8 bg-black dark:bg-white text-white dark:text-black rounded-full border-2 border-white dark:border-gray-800 shadow-xl flex items-center justify-center relative z-10 transition-colors">
                      <Car className="w-4 h-4" />
                    </div>
                    
                    {/* Info Tooltip */}
                    <div className={`absolute top-10 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-3 transition-opacity duration-200 ${activeJob === job.id ? 'opacity-100' : 'opacity-0'}`}>
                      <div className="text-xs font-bold text-gray-900 dark:text-white mb-1">{job.driver}</div>
                      <div className="text-[10px] uppercase font-bold tracking-wider text-pink-600 dark:text-lime-500 mb-2">{job.status}</div>
                      <div className="space-y-1">
                        <div className="flex items-center text-[10px] text-gray-600 dark:text-gray-300">
                          <MapPin className="w-3 h-3 mr-1" />
                          <span className="truncate">{job.dropoff}</span>
                        </div>
                        <div className="flex items-center text-[10px] text-gray-600 dark:text-gray-300">
                          <Clock className="w-3 h-3 mr-1" /> ETA: <span className="font-semibold ml-1">{job.eta}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 flex flex-col transition-colors">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 tracking-tight">Active Jobs Tracking</h3>
          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {activeJobs.map((job) => (
              <div 
                key={job.id} 
                onClick={() => setActiveJob(job.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  activeJob === job.id 
                    ? 'border-pink-500 dark:border-lime-500 bg-pink-50 dark:bg-lime-900/10 shadow-sm' 
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-800'
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                      activeJob === job.id ? 'bg-pink-100 dark:bg-lime-900/30 text-pink-600 dark:text-lime-400' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                    }`}>
                      <Car className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-gray-900 dark:text-white">{job.driver}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Driver</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-semibold text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded uppercase">{job.status}</div>
                  </div>
                </div>
                
                <div className="space-y-2 mt-4 relative">
                  <div className="absolute left-2.5 top-3 bottom-3 w-0.5 bg-gray-200 dark:bg-gray-700"></div>
                  <div className="flex items-center text-xs relative z-10">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 ${activeJob === job.id ? 'bg-white dark:bg-gray-800 border-pink-500 dark:border-lime-500' : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${activeJob === job.id ? 'bg-pink-500 dark:bg-lime-500' : 'bg-gray-300 dark:bg-gray-600'}`}></div>
                    </div>
                    <span className="text-gray-700 dark:text-gray-300 truncate">{job.pickup}</span>
                  </div>
                  <div className="flex items-center text-xs relative z-10">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 bg-gray-100 dark:bg-gray-700 ${activeJob === job.id ? 'border-pink-500 dark:border-lime-500' : 'border-transparent'}`}>
                      <MapPin className={`w-3 h-3 ${activeJob === job.id ? 'text-pink-500 dark:text-lime-500' : 'text-gray-400 dark:text-gray-500'}`} />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300 truncate">{job.dropoff}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
