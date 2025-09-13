import React from 'react'
import MunicipleNavbar from './MunicipleNavbar.jsx';

const Dashboard = () => {
  const stats = [
    {
      title: "Total Parking spots",
      value: "20",
      borderColor: "border-orange-300",
      bgColor: "bg-orange-50"
    },
    {
      title: "Available spots",
      value: "13",
      borderColor: "border-red-300",
      bgColor: "bg-red-50"
    },
    {
      title: "Active Reservations",
      value: "13",
      borderColor: "border-yellow-300",
      bgColor: "bg-yellow-50"
    },
    {
      title: "Pending Complaints",
      value: "07",
      borderColor: "border-purple-300",
      bgColor: "bg-purple-50"
    }
  ];

  const activities = [
    { action: "New parking slot registered", time: "2 hours ago" },
    { action: "User complaint resolved", time: "2 hours ago" },
    { action: "New user registration", time: "2 hours ago" },
    { action: "Parking listing approved", time: "2 hours ago" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <MunicipleNavbar />  
      {/* Main Content */}
      <main className="px-6 py-8">
        <h2 className="text-3xl font-bold text-green-500 mb-8">Admin Dashboard</h2>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`${stat.bgColor} ${stat.borderColor} border-2 rounded-2xl p-6 text-center`}
            >
              <h3 className="text-gray-700 font-medium mb-2">{stat.title}</h3>
              <p className="text-4xl font-bold text-gray-600">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-green-500 mb-6">Recent Activity</h3>
          
          <div className="space-y-6">
            {activities.map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2">
                <span className="text-gray-700 font-medium">{activity.action}</span>
                <span className="text-gray-500 text-sm">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard
