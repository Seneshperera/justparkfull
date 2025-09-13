import React, { useState } from 'react'
import Navbar from './navbar.jsx'
import Image from '../assets/Login.png'
import { FcGoogle } from 'react-icons/fc';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', formData);

      if (response.data.success) {
        // Store token in localStorage
        localStorage.setItem('token', response.data.token);

        // Navigate to the correct dashboard
        navigate(response.data.dashboardUrl);
      } else {
        setError(response.data.message || 'Login failed');
      }
    } catch (err) {
      console.error('Login error:', err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('An error occurred during login');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex flex-col min-h-screen bg-white'>
      <Navbar />

      
      <div className='flex flex-col md:flex-row w-full'>

        {/* Left Side */}
        <div className='flex flex-col w-full md:w-1/2 h-auto items-center px-6 md:px-12'>
          <h1 className='text-3xl md:text-5xl font-semibold font-poppins mt-5 text-center md:text-left'>
            Login
          </h1>

          <form className='w-full max-w-md mt-6' onSubmit={handleSubmit}>
            <div className='mb-4'>
              <label className='block mb-1'>Email:</label>
              <input
                type="email"
                name="email"
                className='w-full p-2 border rounded-md'
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className='mb-4'>
              <label className='block mb-1'>Password:</label>
              <input
                type="password"
                name="password"
                className='w-full p-2 border rounded-md'
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="text-right mt-1">
              <Link to="/forgetpassword"><button className='text-xs text-blue-500 hover:underline'>Forgot Password</button></Link>
            </div>

            {error && (
              <div className="text-red-600 text-sm mb-2">
                {error}
              </div>
            )}

            <div className='mt-4'>
              <button
                type='submit'
                className='w-full bg-[#33A21F] hover:bg-gray-400 rounded-3xl p-3 text-white'
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </div>

            <div className='my-4 flex items-center gap-2'>
              <hr className="flex-grow border-b" />
              <span className="text-gray-400 text-sm">or</span>
              <hr className="flex-grow border-b" />
            </div>

            <button
              type="button"
              className="w-full border border-gray-300 flex items-center justify-center py-2 rounded-full hover:bg-gray-100 transition"
              onClick={() => alert('Google login not implemented')}
            >
              <FcGoogle className="text-xl mr-2" />
              Sign Up with Google
            </button>

            <div className="text-center mt-4 text-sm">
              Don't have an account?
              <Link to='/signup'><button className="text-green-600 font-semibold ml-1 hover:underline">Sign UP</button></Link>
            </div>
          </form>

          <div className='mt-8 text-center'>
            <h1 className='text-2xl md:text-3xl font-semibold font-poppins'>
              Just<span style={{ color: '#33A21F' }}>Park</span>.lk
            </h1>
            <p className='mt-2 text-gray-600 max-w-md'>
              No more circling the block—JustPark.lk gets you a spot in seconds! 
              From daily drives to big events, book ahead for secure, stress-free 
              parking anytime, anywhere.
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div className='flex items-center justify-center w-full md:w-1/2 mt-8 md:mt-0'>
          <div className='max-w-[600px]'>
            <img src={Image} alt="Image" className='w-4/5 md:w-full h-auto object-cover mx-auto' />
          </div>
        </div>

      </div>
    </div>
  )
}

export default Login
