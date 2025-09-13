import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

const Booking = () => {
  // Use proper navigation
  const navigate = useNavigate();
  const location = useLocation();

  // Get selected parking data from navigation state
  const selectedParking = location.state?.selectedParking;

  // Use real parking data or fallback to mock data
  const bookingData = selectedParking ? {
    parkingTitle: selectedParking.title,
    basePrice: selectedParking.price_per_hour,
    location: selectedParking.location,
    owner: selectedParking.contact_name,
    phone: selectedParking.contact_number,
    parkingId: selectedParking.id,
    availableSlots: selectedParking.available_slots
  } : {
    parkingTitle: 'Secure Parking Lot A',
    basePrice: 12,
    location: 'Homagama ABC',
    owner: 'Nimal Perera',
    phone: '0772357123',
    parkingId: 1,
    availableSlots: 4
  };

  // Slot configuration - 4 slots with different statuses
  const [slots, setSlots] = useState([
    { id: 1, status: 'available', selected: false },
    { id: 2, status: 'available', selected: false },
    { id: 3, status: 'booked', selected: false },
    { id: 4, status: 'available', selected: false }
  ]);

  const [bookingDetails, setBookingDetails] = useState({
    arrivingTime: 'Today at 8.30 AM',
    leavingTime: 'Today at 10.30 AM',
    date: '2025 / 07 / 25',
    selectedSlots: [],
    totalPrice: 0
  });

  // Calculate total price when slots change
  useEffect(() => {
    const selectedSlots = slots.filter(slot => slot.selected);
    const totalPrice = selectedSlots.length * bookingData.basePrice * 100; // Convert to LKR
    
    setBookingDetails(prev => ({
      ...prev,
      selectedSlots: selectedSlots,
      totalPrice: totalPrice
    }));
  }, [slots, bookingData.basePrice]);

  const handleSlotClick = (slotId) => {
    setSlots(prevSlots => 
      prevSlots.map(slot => {
        if (slot.id === slotId && slot.status === 'available') {
          return { ...slot, selected: !slot.selected };
        }
        return slot;
      })
    );
  };

  const handleConfirmPay = async () => {
    if (bookingDetails.selectedSlots.length === 0) {
      alert('Please select at least one parking slot');
      return;
    }

    try {
      // Get userId from localStorage token
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please login to continue');
        return;
      }

      // Decode token to get userId
      const payload = JSON.parse(atob(token.split('.')[1]));
      const userId = payload.userId;

      // Prepare booking data
      const bookingDataToSend = {
        driver_id: userId,
        parking_id: bookingData.parkingId, // Use real parking ID from selected parking
        slot_number: bookingDetails.selectedSlots[0].id, // Use first selected slot
        date: bookingDetails.date.replace(/\s/g, ''), // Remove spaces
        start_time: bookingDetails.arrivingTime,
        end_time: bookingDetails.leavingTime,
        total_price: bookingDetails.totalPrice
      };

      // Create booking via API
      const response = await axios.post('http://localhost:5000/api/booking/create', bookingDataToSend, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.data.success) {
        // Navigate to payment page with booking data
        navigate('/driverpg', {
          state: {
            bookingId: response.data.bookingId,
            bookingDetails: bookingDetails,
            bookingData: bookingData,
            totalPrice: bookingDetails.totalPrice
          }
        });
      } else {
        alert('Failed to create booking: ' + response.data.message);
      }
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Failed to create booking. Please try again.');
    }
  };

  const getSlotClassName = (slot) => {
    let baseClass = "w-24 h-32 rounded-2xl flex items-center justify-center font-medium text-gray-700 cursor-pointer transition-all duration-200 ";
    
    if (slot.status === 'booked') {
      return baseClass + "bg-red-300 cursor-not-allowed opacity-75";
    } else if (slot.selected) {
      return baseClass + "bg-green-400 text-white shadow-lg transform scale-105";
    } else {
      return baseClass + "bg-green-200 hover:bg-green-300 hover:shadow-md";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h2 className="text-3xl font-bold mb-8">
          <span className="text-green-600">Booking</span> Information
        </h2>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Side - Slot Selection and Booking Details */}
          <div className="flex-1 space-y-6">
            {/* Slot Selection */}
            <div className="bg-white rounded-2xl p-6 border-2 border-gray-200">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Select Parking Slots</h3>
              <div className="flex justify-center space-x-4">
                {slots.map((slot) => (
                  <div key={slot.id} className="flex flex-col items-center">
                    <div
                      className={getSlotClassName(slot)}
                      onClick={() => handleSlotClick(slot.id)}
                    >
                      <div className="text-center">
                        <div className="text-sm font-bold">
                          {slot.status === 'booked' ? 'Booked' : 
                           slot.status === 'available' ? 'Available' : 'Available'}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500 mt-2">Slot {slot.id}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center text-sm text-gray-600">
                <p>Green: Available • Red: Booked • Click available slots to select</p>
              </div>
            </div>

            {/* Booking Details */}
            <div className="bg-white rounded-2xl p-6 border-2 border-gray-200">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Booking Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">Arriving Time</span>
                  <span className="text-gray-900">{bookingDetails.arrivingTime}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">Leaving Time</span>
                  <span className="text-gray-900">{bookingDetails.leavingTime}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">Date</span>
                  <span className="text-gray-900">{bookingDetails.date}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">Selected Slots</span>
                  <span className="text-gray-900">
                    {bookingDetails.selectedSlots.length > 0 
                      ? `${bookingDetails.selectedSlots.length} slot(s)` 
                      : 'None selected'}
                  </span>
                </div>
                <div className="flex justify-between items-center border-t pt-4">
                  <span className="font-bold text-gray-700">Total Price</span>
                  <span className="font-bold text-xl text-gray-900">
                    LKR {bookingDetails.totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Confirm Button */}
            <button
              onClick={handleConfirmPay}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-2xl transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
              disabled={bookingDetails.selectedSlots.length === 0}
            >
              Confirm Pay
            </button>
          </div>

          {/* Right Side - Location Info and Map */}
          <div className="lg:w-80">
            <div className="bg-white rounded-2xl p-6 border-2 border-gray-200">
              {/* Map placeholder */}
              <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg mb-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-green-200 opacity-50"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white bg-opacity-80 px-3 py-1 rounded-full text-sm font-medium">
                    📍 Location Map
                  </div>
                </div>
                {/* Simulated map elements */}
                <div className="absolute top-4 left-4 w-2 h-2 bg-red-500 rounded-full"></div>
                <div className="absolute top-8 right-6 w-2 h-2 bg-red-500 rounded-full"></div>
                <div className="absolute bottom-6 left-8 w-2 h-2 bg-red-500 rounded-full"></div>
                <div className="absolute bottom-4 right-4 w-3 h-3 bg-blue-600 rounded-full border-2 border-white"></div>
              </div>

              <h3 className="text-xl font-bold text-gray-800 mb-2">{bookingData.location}</h3>
              <p className="text-gray-600 mb-4">{bookingData.owner} • {bookingData.phone}</p>
              
              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">Hourly Charge</span>
                  <span className="font-bold text-lg">LKR {(bookingData.basePrice * 100).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;