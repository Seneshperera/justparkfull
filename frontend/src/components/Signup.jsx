import React, { useState } from "react";
import Navbar from "./navbar.jsx";
import SignupImage from "../assets/signup.png";
import { FaCarSide } from "react-icons/fa";
import { GiFarmer } from "react-icons/gi";
import { MdBusiness } from "react-icons/md";
import { useNavigate } from 'react-router-dom'
import {Link} from 'react-router-dom'
import axios from 'axios';

const Signup = () => {
  const [selectedRole, setSelectedRole] = useState("");
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    nic: '',
    phone_number: '',
    password: '',
    confirm_password: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setSuccess('');
  setLoading(true);

  if (!selectedRole) {
    setError("Please select a role before creating an account.");
    setLoading(false);
    return;
  }

  if (formData.password !== formData.confirm_password) {
    setError("Passwords do not match.");
    setLoading(false);
    return;
  }

  try {
    const response = await axios.post('http://localhost:5000/api/auth/register', {
      ...formData,
      user_type: selectedRole
    });

    if (response.data.success) {
      setSuccess("Registration successful! Please check your email to verify your account.");
    } else {
      setError(response.data.message || "Registration failed. Please try again.");
    }
  } catch (err) {
    console.error('Registration error:', err);
    setError(err.response?.data?.message || "Registration failed. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <div className="flex flex-col md:flex-row items-center justify-center w-full px-6 md:px-12 py-10 gap-10">
        
        {/* Left Side - Form */}
        <div className="flex flex-col w-full md:w-1/2">
          <h1 className="text-5xl font-bold mb-6">Sign Up</h1>

          {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
          {success && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</div>}

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div>
              <label className="text-sm font-medium">Full Name</label>
              <input
                type="text"
                name="full_name"
                placeholder="Enter Full Name"
                value={formData.full_name}
                onChange={handleInputChange}
                className="w-full mt-1 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            {/* Role Buttons */}
            <div className="flex gap-4 flex-wrap">
              <label
                className={`flex items-center gap-2 px-4 py-2 rounded-full shadow cursor-pointer transition
                ${selectedRole === "driver" ? "bg-green-500 text-white hover:bg-green-600" : "bg-gray-200 text-black hover:bg-gray-300"}`}
              >
                <input
                  type="radio"
                  name="role"
                  value="driver"
                  className="hidden"
                  checked={selectedRole === "driver"}
                  onChange={() => setSelectedRole("driver")}
                />
                <FaCarSide /> Driver
              </label>

              <label
                className={`flex items-center gap-2 px-4 py-2 rounded-full shadow cursor-pointer transition
                ${selectedRole === "landowner" ? "bg-green-500 text-white hover:bg-green-600" : "bg-gray-200 text-black hover:bg-gray-300"}`}
              >
                <input
                  type="radio"
                  name="role"
                  value="landowner"
                  className="hidden"
                  checked={selectedRole === "landowner"}
                  onChange={() => setSelectedRole("landowner")}
                />
                <GiFarmer /> Landowner
              </label>

              <label
                className={`flex items-center gap-2 px-4 py-2 rounded-full shadow cursor-pointer transition
                ${selectedRole === "municipal" ? "bg-green-500 text-white hover:bg-green-600" : "bg-gray-200 text-black hover:bg-gray-300"}`}
              >
                <input
                  type="radio"
                  name="role"
                  value="municipal"
                  className="hidden"
                  checked={selectedRole === "municipal"}
                  onChange={() => setSelectedRole("municipal")}
                />
                <MdBusiness /> Municipal
              </label>
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full mt-1 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            {/* NIC */}
            <div>
              <label className="text-sm font-medium">NIC</label>
              <input
                type="text"
                name="nic"
                placeholder="Enter NIC"
                value={formData.nic}
                onChange={handleInputChange}
                className="w-full mt-1 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="text-sm font-medium">Phone Number</label>
              <input
                type="tel"
                name="phone_number"
                placeholder="Enter Phone Number"
                value={formData.phone_number}
                onChange={handleInputChange}
                className="w-full mt-1 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full mt-1 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-sm font-medium">Confirm Password</label>
              <input
                type="password"
                name="confirm_password"
                placeholder="Confirm Password"
                value={formData.confirm_password}
                onChange={handleInputChange}
                className="w-full mt-1 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 items-center">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white py-3 rounded-full"
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </div>

            <div className="text-center text-sm">
              Do you have an account?{" "}
              <Link to='/login'>
                <button className="text-green-600 font-semibold hover:underline">
                Login
                </button>
              </Link>
            </div>
          </form>
        </div>

        {/* Right Side */}
        <div className="flex flex-col items-center  w-full md:w-1/2">
          <img
            src={SignupImage}
            alt="Signup Illustration"
            className="w-4/5 max-w-md mx-auto"
          />
          <h1 className="text-3xl font-bold mt-6">
            Just<span className="text-green-600">Park</span>.lk
          </h1>
          <p className="text-gray-500 mt-2 text-center  max-w-lg">
            No more circling the block — JustPark.lk gets you a spot in seconds!
            From daily drives to big events, book ahead for secure, stress-free
            parking anytime, anywhere.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
