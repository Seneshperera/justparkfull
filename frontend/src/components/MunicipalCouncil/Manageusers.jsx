import React, { useState } from 'react';
import { Search } from 'lucide-react';
import MunicipleNavbar from './MunicipleNavbar.jsx';

const Manageusers = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const users = [
    {
      id: 'U-001',
      name: 'John Silva',
      role: 'Driver',
      email: 'john.silva@email.com',
      status: 'Active'
    },
    {
      id: 'U-002',
      name: 'Mary Fernando',
      role: 'Landowner',
      email: 'mary.fernando@email.com',
      status: 'Suspended'
    }
  ];

  const filters = ['All', 'Drivers', 'Landowners'];

  const getRoleColor = (role) => {
    return role === 'Driver' ? 'bg-green-500 text-white' : 'bg-green-600 text-white';
  };

  const getStatusColor = (status) => {
    return status === 'Active' ? 'bg-green-500 text-white' : 'bg-red-500 text-white';
  };

  return (
    <div className="min-h-screen bg-gray-50">
        <MunicipleNavbar />

      <main className="px-6 py-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Manage Users</h2>
          <p className="text-gray-600">Search, view, and manage platform users.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between">
        
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name, email, or role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-100 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-700"
              />
            </div>

          
            <div className="flex items-center space-x-2 ml-6">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors ${
                    activeFilter === filter
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

 
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Users (2)</h3>
          
      
          <div className="bg-gray-200 rounded-lg p-4 mb-4">
            <div className="grid grid-cols-4 gap-4">
              <div className="font-semibold text-gray-700">Name</div>
              <div className="font-semibold text-gray-700">Role</div>
              <div className="font-semibold text-gray-700">Email</div>
              <div className="font-semibold text-gray-700">Status</div>
            </div>
          </div>

     
          <div className="space-y-3">
            {users.map((user) => (
              <div key={user.id} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                <div className="grid grid-cols-4 gap-4 items-center">
               
                  <div>
                    <div className="font-semibold text-gray-900">{user.name}</div>
                    <div className="text-sm text-gray-500">ID: {user.id}</div>
                  </div>
           

                  <div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                  </div>
                  
            
                  <div className="text-gray-700">
                    {user.email}
                  </div>
                  
              
                  <div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(user.status)}`}>
                      {user.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            
            <div className="bg-gray-50 rounded-lg p-4 h-16 opacity-30"></div>
            <div className="bg-gray-50 rounded-lg p-4 h-16 opacity-30"></div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Manageusers
