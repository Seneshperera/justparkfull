import React, { useState } from "react";
import Navbar from "./navbar.jsx";
import SignupImage from "../assets/signup.png";
import { FaCarSide } from "react-icons/fa";
import { GiFarmer } from "react-icons/gi";
import { useNavigate } from 'react-router-dom'
import {Link} from 'react-router-dom'
import axios from 'axios';

const Signup = () => {
  const [full_name, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [nic, setNic] = useState("");
  const [phone_number, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirm_password, setConfirmPassword] = useState("");
  const [user_type, setUserType] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!selectedRole) {
      alert("Please select a role before creating an account.");
      return;
    }
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', {
        full_name,
        email,
        nic,
        phone_number,
        user_type,
        password,
        confirm_password
      });

      if (response.data.success && response.data.requiresVerification) {
        alert('Please verify your account');
        navigate('/verification-success');
      } else {
        alert('Registration successful!');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <div className="flex flex-col md:flex-row items-center justify-center w-full px-6 md:px-12 py-10 gap-10">
        
        {/* Left Side - Form */}
        <div className="flex flex-col w-full md:w-1/2">
          <h1 className="text-5xl font-bold mb-6">Sign Up</h1>

          <form className="space-y-4 on" onSubmit={handleSignup}>
            {/* Full Name */}
  <div>
    <label className="text-sm font-medium">Full Name</label>
    <input
      type="text"
      placeholder="Enter Full Name"
      value={full_name}
      onChange={(e) => setFullName(e.target.value)}
      className="w-full mt-1 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
      required
    />
  </div>

  {/* Role Buttons */}
  <div className="flex gap-4">
    <label className={`flex items-center gap-2 px-4 py-2 rounded-full shadow cursor-pointer transition 
      ${selectedRole === "driver" ? "bg-green-500 text-white hover:bg-green-600" : "bg-gray-200 text-black hover:bg-gray-300"}`}>
      <input
        type="radio"
        name="role"
        value="driver"
        className="hidden"
        checked={selectedRole === "driver"}
        onChange={() => {
          setSelectedRole("driver");
          setUserType("driver");
        }}
      />
      <FaCarSide /> Driver
    </label>

    <label className={`flex items-center gap-2 px-4 py-2 rounded-full shadow cursor-pointer transition 
      ${selectedRole === "landowner" ? "bg-green-500 text-white hover:bg-green-600" : "bg-gray-200 text-black hover:bg-gray-300"}`}>
      <input
        type="radio"
        name="role"
        value="landowner"
        className="hidden"
        checked={selectedRole === "landowner"}
        onChange={() => {
          setSelectedRole("landowner");
          setUserType("landowner");
        }}
      />
      <GiFarmer /> Landowner
    </label>
  </div>

  {/* Email */}
  <div>
    <label className="text-sm font-medium">Email</label>
    <input
      type="email"
      placeholder="Enter Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      className="w-full mt-1 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
      required
    />
  </div>

  {/* NIC */}
  <div>
    <label className="text-sm font-medium">NIC</label>
    <input
      type="text"
      placeholder="Enter NIC"
      value={nic}
      onChange={(e) => setNic(e.target.value)}
      className="w-full mt-1 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
      required
    />
  </div>

  {/* Phone Number */}
  <div>
    <label className="text-sm font-medium">Phone Number</label>
    <input
      type="tel"
      placeholder="Enter Phone Number"
      value={phone_number}
      onChange={(e) => setPhoneNumber(e.target.value)}
      className="w-full mt-1 p-3 border-2 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
      required
    />
  </div>

  {/* Password */}
  <div>
    <label className="text-sm font-medium">Password</label>
    <input
      type="password"
      placeholder="Enter Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      className="w-full mt-1 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
      required
    />
  </div>

  {/* Confirm Password */}
  <div>
    <label className="text-sm font-medium">Confirm Password</label>
    <input
      type="password"
      placeholder="Confirm Password"
      value={confirm_password}
      onChange={(e) => setConfirmPassword(e.target.value)}
      className="w-full mt-1 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
      required
    />
  </div>

            {/* Buttons */}
            <div className="flex gap-4 items-center">
              
                <button
                  type="submit"
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-full"
                >
                  Create Account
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
