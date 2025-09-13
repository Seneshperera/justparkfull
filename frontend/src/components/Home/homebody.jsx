import React from 'react'
import Home from '../../assets/home.png'
import { useNavigate } from 'react-router-dom'


const homebody = () => {
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    navigate('/search')
  }

  return (
    <div className='w-full h-auto flex flex-col lg:flex-row'>
      {/* Left Section */}
      <div className='flex flex-col w-full lg:w-1/2 mt-10 lg:mt-20'>
        <div className='max-w-[550px] mx-4 sm:mx-8 lg:mx-16 text-center lg:text-left'>
          <h1 className='text-3xl sm:text-4xl lg:text-5xl font-sans font-bold text-[#050038]'>
            Better than searching, best with <span style={{ color: '#33A21F' }}>booking</span>, park smart <span style={{ color: '#33A21F' }}>in seconds.</span>
          </h1>
        </div>

        <div className='max-w-[500px] border flex flex-col border-[#33A21F] rounded-3xl p-4 sm:p-6 mx-4 sm:mx-8 lg:mx-16 mt-6 lg:mt-10'>
          <form className="space-y-4" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Enter the place or postal code..."
              className="w-full p-3 border-2 rounded-full focus:outline-none"
            />

            <div>
              <label className="block text-sm mb-1">Date</label>
              <input
                type="date"
                className="w-full sm:w-2/3 p-3 border-2 rounded-full focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Time</label>
              <input
                type="time"
                className="w-full sm:w-2/3 p-3 border-2 rounded-full focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#33A21F] hover:bg-gray-400 text-white p-3 rounded-full"
              onClick={() => navigate("/search", { state: { isDriver: false } })}
            >
              Search For Parking Places
            </button>
          </form>
        </div>
      </div>

      {/* Right Section */}
      <div className='w-full lg:w-1/2 h-auto flex flex-col items-center lg:items-start mt-8 lg:mt-0 px-4 sm:px-8 lg:px-0'>
        <div className='max-w-[600px]'>
          <img src={Home} alt="home" className='mt-6 lg:mt-10 object-cover w-full' />
        </div>

        <p className='mt-4 text-center lg:text-left px-2 sm:px-4'>
          Skip the hassle of finding parking! JustPark.lk lets you reserve your spot instantly—whether for daily commutes, events, or long stays. Enjoy real-time availability, secure payments, and guaranteed parking at the best locations. Book online, park stress-free!
        </p>
      </div>
    </div>
  )
}

export default homebody
