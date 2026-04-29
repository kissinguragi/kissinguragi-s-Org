import React, { useState } from 'react';
import { User } from '../types';
import { MoreHorizontal, Shield, Mail, Calendar, UserPlus, Search, Car, X } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../lib/utils';

const INITIAL_USERS: User[] = [
  { id: '1', name: 'Olivia Martin', email: 'olivia@nexus.io', role: 'super_admin', status: 'active', lastLogin: new Date().toISOString() },
  { id: '2', name: 'Jackson Lee', email: 'j.lee@nexus.io', role: 'ops', status: 'active', lastLogin: new Date(Date.now() - 86400000).toISOString() },
  { id: '3', name: 'Robert Chen', email: 'r.chen@nexus.io', role: 'driver', status: 'active', vehicle: 'Toyota Camry 2022', licensePlate: 'ABC-1234', lastLogin: new Date(Date.now() - 86400000*2).toISOString() },
  { id: '4', name: 'Isabella Nguyen', email: 'isa.nguyen@nexus.io', role: 'user', status: 'inactive', lastLogin: new Date(Date.now() - 86400000*5).toISOString() },
  { id: '5', name: 'William Chen', email: 'william@nexus.io', role: 'user', status: 'active', lastLogin: new Date(Date.now() - 86400000*2).toISOString() },
];

export function UsersView() {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newUserData, setNewUserData] = useState<Partial<User>>({
    name: '',
    email: '',
    role: 'user',
    status: 'active',
  });

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserData.name || !newUserData.email) return;

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: newUserData.name,
      email: newUserData.email,
      role: newUserData.role as User['role'],
      status: newUserData.status as User['status'],
      lastLogin: new Date().toISOString(),
      ...(newUserData.role === 'driver' && {
        vehicle: newUserData.vehicle,
        licensePlate: newUserData.licensePlate,
      }),
    };

    setUsers([newUser, ...users]);
    setIsAddModalOpen(false);
    setNewUserData({ name: '', email: '', role: 'user', status: 'active' });
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full min-h-[500px]">
        <div className="p-6 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 tracking-tight">Active Users</h2>
            <p className="text-sm text-gray-500">Manage your team members and their permissions here.</p>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center justify-center px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add User
            </button>
          </div>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50/50">
                <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider">User</th>
                <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider">Status</th>
                <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider">Role</th>
                <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider hidden lg:table-cell">Vehicle Info</th>
                <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider hidden md:table-cell">Last Login</th>
                <th className="py-4 px-6"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="py-4 px-6">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 overflow-hidden flex-shrink-0 flex items-center justify-center text-gray-600 font-medium">
                        {user.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="font-medium text-gray-900">{user.name}</div>
                        <div className="flex items-center text-sm text-gray-500 mt-0.5">
                          <Mail className="w-3 h-3 mr-1" />
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={cn(
                      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
                      user.status === 'active' 
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
                        : "bg-gray-100 text-gray-600 border-gray-200"
                    )}>
                      {user.status === 'active' ? 'Active' : 'Offline'}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center text-sm text-gray-700">
                      <Shield className="w-3.5 h-3.5 mr-1.5 text-gray-400" />
                      <span className="capitalize">{user.role.replace('_', ' ')}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 hidden lg:table-cell">
                    {user.vehicle ? (
                      <div className="flex flex-col">
                        <div className="flex items-center text-sm font-medium text-gray-900">
                          <Car className="w-3.5 h-3.5 mr-1.5 text-gray-400" />
                          {user.vehicle}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5 uppercase tracking-wider ml-5">
                          {user.licensePlate}
                        </div>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400 italic">--</span>
                    )}
                  </td>
                  <td className="py-4 px-6 hidden md:table-cell text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1.5 text-gray-400" />
                      {format(new Date(user.lastLogin), 'MMM d, yyyy')}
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
          {filteredUsers.length === 0 && (
            <div className="p-12 text-center text-gray-500">
              No users found matching your search.
            </div>
          )}
        </div>
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-900">Add New User</h3>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleAddUser} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  value={newUserData.name}
                  onChange={e => setNewUserData({...newUserData, name: e.target.value})}
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  value={newUserData.email}
                  onChange={e => setNewUserData({...newUserData, email: e.target.value})}
                  placeholder="john@example.com"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                  <select 
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    value={newUserData.role}
                    onChange={e => setNewUserData({...newUserData, role: e.target.value as User['role']})}
                  >
                    <option value="user">User</option>
                    <option value="driver">Driver</option>
                    <option value="ops">Operations</option>
                    <option value="super_admin">Admin</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select 
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    value={newUserData.status}
                    onChange={e => setNewUserData({...newUserData, status: e.target.value as 'active' | 'inactive'})}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {newUserData.role === 'driver' && (
                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Model</label>
                    <input 
                      type="text" 
                      required={newUserData.role === 'driver'}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                      value={newUserData.vehicle || ''}
                      onChange={e => setNewUserData({...newUserData, vehicle: e.target.value})}
                      placeholder="Toyota Alphard"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">License Plate</label>
                    <input 
                      type="text" 
                      required={newUserData.role === 'driver'}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                      value={newUserData.licensePlate || ''}
                      onChange={e => setNewUserData({...newUserData, licensePlate: e.target.value})}
                      placeholder="SBA 1234 A"
                    />
                  </div>
                </div>
              )}
              
              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-black hover:bg-gray-800 rounded-lg transition-colors"
                >
                  Add User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
