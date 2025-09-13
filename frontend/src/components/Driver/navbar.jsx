import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear auth/session storage (example)
    localStorage.removeItem('token'); 
    sessionStorage.clear();

    // Redirect to login page
    navigate('/login');
  };

  return (
    <div className="w-full bg-white shadow-lg">
      <div className="flex justify-between items-center px-4 md:px-8 h-[70px]">
        {/* Logo */}
        <h1 className="text-2xl md:text-3xl font-semibold font-poppins">
          Just<span style={{ color: '#33A21F' }}>Park</span>.lk
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex justify-between items-center gap-8">
          <ul className="flex gap-6">
            <li>
              <button className="hover:text-gray-400" onClick={() => navigate("/search", { state: { isDriver: true } })}>Search</button>
            </li>
          </ul>
          <ul className="flex gap-6 items-center">
            <li className="hover:text-gray-400">
              <Link to="/DriverDashboard">Dashboard</Link>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
            </li>
          </ul>
        </div>

        {/* Mobile Hamburger Icon */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <HiX className="text-3xl text-gray-700" />
            ) : (
              <HiMenu className="text-3xl text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-md">
          <ul className="flex flex-col gap-3 px-4 py-3">
            <li className="hover:text-gray-400">
              <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
            </li>
            <li className="hover:text-gray-400">
              <a href="#" onClick={() => setIsOpen(false)}>About</a>
            </li>
            <li className="hover:text-gray-400">
              <Link to="/search" onClick={() => setIsOpen(false)}>Search</Link>
            </li>
            <li className="hover:text-gray-400">
              Contact Sales
            </li>
            <li className="hover:text-gray-400">
              <Link to="/DriverDashboard" onClick={() => setIsOpen(false)}>Dashboard</Link>
            </li>
            <li>
              <button
                onClick={() => { setIsOpen(false); handleLogout(); }}
                className="w-full text-left px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
