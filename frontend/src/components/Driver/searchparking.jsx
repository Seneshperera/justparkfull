import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const SearchParking = () => {
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('Recommended')
    const [parkingSpaces, setParkingSpaces] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [searchParams, setSearchParams] = useState({
        area: '',
        date: '',
        fromTime: '',
        toTime: ''
    })

    // Fetch parking spaces only when user searches with area
    // Removed automatic fetch on mount to avoid error when area is empty

    const fetchParkingSpaces = async (params = {}) => {
        setLoading(true)
        setError('')
        try {
            const queryParams = new URLSearchParams(params).toString()
            // Add status=active filter to only get active parking spots
            const url = `http://localhost:5000/api/parking/search?${queryParams}&status=active`
            const response = await axios.get(url)

            if (response.data.success) {
                setParkingSpaces(response.data.data)
            } else {
                setError('Failed to load parking spaces')
            }
        } catch (err) {
            console.error('Error fetching parking spaces:', err)
            setError('Failed to load parking spaces')
        } finally {
            setLoading(false)
        }
    }

    const handleSearch = () => {
        if (!searchParams.area.trim()) {
            setError('Please enter a location to search')
            return
        }
        fetchParkingSpaces(searchParams)
    }

    const handleInputChange = (field, value) => {
        setSearchParams(prev => ({
            ...prev,
            [field]: value
        }))
    }

  const priceMarkers = [
    { id: 1, x: '40%', y: '30%', price: '$10', isHighlighted: true },
    { id: 2, x: '60%', y: '50%', price: '$12', isHighlighted: false },
  ]

  const soldOutMarkers = [
    { id: 3, x: '70%', y: '40%' },
  ]

  return (
    <>
      <div className='w-full h-auto bg-white px-6 py-4 border-b'>
        <div className='max-w-7xl mx-auto flex flex-col lg:flex-row gap-4 items-start lg:items-end'>
          <div className='flex-1'>
            <label className='block text-sm font-medium text-gray-700 mb-2' style={{ color: '#33A21F' }}>Park at</label>
            <input
              type="text"
              value={searchParams.area}
              onChange={(e) => handleInputChange('area', e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none"
              style={{ borderColor: '#33A21F' }}
              placeholder="Enter location"
            />
          </div>

          <div className='min-w-[200px]'>
            <label className='block text-sm font-medium text-gray-700 mb-2' style={{ color: '#33A21F' }}>From</label>
            <select
              value={searchParams.fromTime}
              onChange={(e) => handleInputChange('fromTime', e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none bg-white"
              style={{ borderColor: '#33A21F' }}
            >
              <option value="">Select time</option>
              <option value="14:00">Today at 14:00</option>
              <option value="15:00">Today at 15:00</option>
              <option value="16:00">Today at 16:00</option>
              <option value="14:00">Tomorrow at 14:00</option>
            </select>
          </div>

          <div className='min-w-[200px]'>
            <label className='block text-sm font-medium text-gray-700 mb-2' style={{ color: '#33A21F' }}>Until</label>
            <select
              value={searchParams.toTime}
              onChange={(e) => handleInputChange('toTime', e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none bg-white"
              style={{ borderColor: '#33A21F' }}
            >
              <option value="">Select time</option>
              <option value="18:00">Today at 18:00</option>
              <option value="19:00">Today at 19:00</option>
              <option value="20:00">Today at 20:00</option>
              <option value="18:00">Tomorrow at 18:00</option>
            </select>
          </div>

          <div className='min-w-[120px]'>
            <button
              onClick={handleSearch}
              className="w-full px-6 py-3 text-white font-medium rounded-lg transition-colors hover:opacity-90 mt-6"
              style={{ backgroundColor: '#33A21F' }}
              disabled={loading}
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className='w-full h-auto bg-white px-6 py-4 border-b'>
        <div className='max-w-7xl mx-auto flex flex-row items-center justify-between'>
          <div className='flex space-x-8'>
            <button className='pb-2 px-1 font-medium text-sm border-b-2 transition-colors' style={{ color: '#33A21F', borderColor: '#33A21F' }}>
              Recommended
            </button>
            <button className='pb-2 px-1 font-medium text-sm text-gray-500 border-b-2 border-transparent hover:text-gray-700 transition-colors'>
              Cheapest
            </button>
            <button className='pb-2 px-1 font-medium text-sm text-gray-500 border-b-2 border-transparent hover:text-gray-700 transition-colors'>
              Closest
            </button>
          </div>

          <button className='flex items-center space-x-2 px-4 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors'>
            <span className='text-sm font-medium'>⚙️ Filters</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className='flex-1 flex flex-row'>
        {/* Parking List */}
        <div className='w-full lg:w-96 bg-gray-50 h-full overflow-y-auto'>
          <div className='p-4 space-y-4'>
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
                <p className="mt-2 text-gray-600">Loading parking spaces...</p>
              </div>
            ) : error ? (
              <div className="text-center py-8">
                <p className="text-red-600">{error}</p>
              </div>
            ) : parkingSpaces.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-600">
                  {searchParams.area.trim() ? 'No parking spaces found. Try a different location.' : 'Enter a location above and click Search to find parking spaces.'}
                </p>
              </div>
            ) : (
              parkingSpaces.map((space, index) => (
                <div key={space.id || index} className='w-full bg-white rounded-lg border-2 border-gray-200 hover:shadow-lg transition-shadow'>
                  <div className='p-4'>
                    <div className='flex flex-row gap-4'>
                      <div className='w-20 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200 flex items-center justify-center'>
                        <span className='text-gray-500 text-xs'>PARKING</span>
                      </div>

                      <div className='flex-1 flex flex-col'>
                        <h3 className='font-medium text-gray-900 hover:text-[#33A21F] cursor-pointer transition-colors text-base'>
                          {space.title}
                        </h3>
                        <p className='text-sm text-gray-600 mt-1'>{space.location}</p>

                        <div className='flex items-center gap-3 mt-2'>
                          <span className='text-xs text-gray-600'>
                            {space.available_slots} slots available
                          </span>
                          <span className='text-xs text-gray-600'>
                            Total: {space.total_slots} slots
                          </span>
                        </div>

                        <div className='flex items-center gap-1 mt-2 text-xs text-gray-600'>
                          <span>👤</span>
                          <span>{space.contact_name}</span>
                        </div>

                        <div className='flex items-center gap-1 mt-1 text-xs text-gray-600'>
                          <span>📞</span>
                          <span>{space.contact_number}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      className='w-full text-white font-medium py-3 px-4 rounded-lg mt-4 transition-colors hover:opacity-90'
                      style={{ backgroundColor: '#33A21F' }}
                      onClick={() => navigate('/booking', { state: { selectedParking: space } })}
                    >
                      Reserve for Rs. {space.price_per_hour}/hr
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Map View */}
        <div className='flex-1 relative min-h-[600px]' style={{ background: 'linear-gradient(135deg, #E0F2FE 0%, #DCFCE7 100%)' }}>
          {/* Map background pattern */}
          <div className='absolute inset-0 opacity-30'>
            <div className='w-full h-full' style={{ background: 'linear-gradient(135deg, #BFDBFE 0%, #BBF7D0 50%, #BFDBFE 100%)' }}></div>
          </div>

          {/* Price markers */}
          {priceMarkers.map((marker) => (
            <div
              key={marker.id}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all hover:scale-110 px-3 py-2 rounded-full text-sm font-bold shadow-lg ${
                marker.isHighlighted
                  ? 'text-white'
                  : 'bg-white border-2 border-gray-800 text-gray-800'
              }`}
              style={{
                left: marker.x,
                top: marker.y,
                backgroundColor: marker.isHighlighted ? '#FF8C00' : undefined
              }}
            >
              {marker.price}
            </div>
          ))}

          {/* Sold out markers */}
          {soldOutMarkers.map((marker) => (
            <div
              key={marker.id}
              className='absolute transform -translate-x-1/2 -translate-y-1/2 bg-gray-400 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg'
              style={{ left: marker.x, top: marker.y }}
            >
              SOLD OUT
            </div>
          ))}

          {/* Map controls */}
          <div className='absolute top-4 right-4 flex flex-col space-y-2'>
            <button className='bg-white shadow-lg rounded-lg p-3 hover:bg-gray-50 transition-colors'>
              <span className='text-xl font-bold'>+</span>
            </button>
            <button className='bg-white shadow-lg rounded-lg p-3 hover:bg-gray-50 transition-colors'>
              <span className='text-xl font-bold'>−</span>
            </button>
          </div>

          {/* Location indicator */}
          <div className='absolute bottom-8 right-8 bg-white rounded-full shadow-lg p-3'>
            <div className='w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center'>
              <div className='w-2 h-2 bg-white rounded-full'></div>
            </div>
          </div>

          {/* Map attribution */}
          <div className='absolute bottom-2 left-2 text-xs text-gray-500 bg-white bg-opacity-75 px-2 py-1 rounded'>
            Google
          </div>
        </div>
      </div>
    </>
  )
}

export default SearchParking
