import React from 'react'
import { Link } from 'react-router-dom';

const MunicipleNavbar = () => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
    <div className="flex items-center justify-between">
        <div className="flex items-center space-x-8">
        <h1 className="text-2xl font-bold">
            Just<span className="text-green-500">Park</span>.lk
        </h1>
        <nav className="flex items-center space-x-6">
            <a href="#" className="text-gray-600 hover:text-gray-900">About</a>
            <a href="#" className="text-gray-600 hover:text-gray-900">Services</a>
        </nav>
        </div>
        
        <div className="flex items-center space-x-6">
        <nav className="flex items-center space-x-6">
            <Link to='/mdashboard'><button className='text-gray-600 hover:text-gray-900'>Dashboard</button></Link>
            <Link to='/manage-users'><button className='text-gray-600 hover:text-gray-900'>Spot management</button></Link>
            <Link to="/verify-users-new" className="text-gray-600 hover:text-gray-900">Verify users</Link>
        </nav>
        <Link to='/login'>
        <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-medium">
            Logout
        </button>
        </Link>
        </div>
    </div>
    </header>      
  )
}

export default MunicipleNavbar
