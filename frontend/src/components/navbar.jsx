import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full bg-white shadow-md">
      <div className="flex justify-between items-center px-4 md:px-8 h-[70px]">
        {/* Logo */}
        <h1 className="text-2xl md:text-3xl font-semibold font-poppins">
          Just<span style={{ color: '#33A21F' }}>Park</span>.lk
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex justify-between items-center gap-8">
          <ul className="flex gap-6">
            <li className="hover:text-gray-400">
              <Link to="/">Home</Link>
            </li>
            <li className="hover:text-gray-400">
              <a href="#">About</a>
            </li>
            <li className="hover:text-gray-400">
              <a href="#">Service</a>
            </li>
          </ul>
          <ul className="flex gap-6 items-center">
            <li className="hover:text-gray-400">Contact Sales</li>
            <li className="hover:text-gray-400">
              <Link to="/login">Login</Link>
            </li>
          </ul>
          <button className="bg-[#33A21F] hover:bg-gray-400 rounded-3xl px-4 py-2 text-white">
            <Link to="/signup">Sign up free</Link>
          </button>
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
              <a href="#" onClick={() => setIsOpen(false)}>Service</a>
            </li>
            <li className="hover:text-gray-400">
              Contact Sales
            </li>
            <li className="hover:text-gray-400">
              <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
            </li>
            <li>
              <button className="bg-[#33A21F] hover:bg-gray-400 rounded-3xl px-4 py-2 text-white w-full">
                <Link to="/signup" onClick={() => setIsOpen(false)}>Sign up free</Link>
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
