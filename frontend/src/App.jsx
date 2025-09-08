import React from 'react'
import Home from './components/Home/home.jsx'
import { Routes, Route } from 'react-router-dom';
import Login from './components/Login.jsx';
import Signup from './components/Signup.jsx';
import Forgetpassword from './components/Forgetpassword.jsx'
import Error from './components/Error.jsx';
import Search from './search.jsx'
import Booking from './components/Driver/booking.jsx'
import Drivergateway from './Drivergateway.jsx'
import Driverpg from './components/Driver/Driverpg.jsx'
import BookS from './BookS.jsx'
import Dashboard from './pages/Dashboard';
import SpotManagement from './pages/SpotManagement';
import AddParking from './pages/AddParking'
import Profile from './pages/Profile';
import VerificationSuccess from './pages/VerificationSuccess';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgetpassword" element={<Forgetpassword />} />
      <Route path="/error" element={<Error />} />

      <Route path="/search" element={<Search />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/Drivergateway" element={<Drivergateway />} />
      <Route path="/driverpg" element={<Driverpg />} />
      <Route path="/bookingsuccess" element={<BookS />} />

      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard/landowner" element={<Dashboard />} />
      <Route path="/dashboard/municipal" element={<Dashboard />} />
      <Route path="/spot-management" element={<SpotManagement />} />
      <Route path="/add-parking" element={<AddParking />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/verification-success" element={<VerificationSuccess />} />
    </Routes>
  )
}

export default App
