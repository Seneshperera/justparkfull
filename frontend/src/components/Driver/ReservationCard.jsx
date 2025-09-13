import React from 'react';
import { MapPin, Calendar, Clock, Trash2, Plus } from 'lucide-react';

/**
 * Component to display a single reservation card
 * @param {Object} booking - The booking data
 * @param {boolean} isActive - Whether the booking is active or completed
 */
const ReservationCard = ({ booking, isActive }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {booking.location || booking.parking_name}
          </h3>
          <p className="text-sm text-gray-600 mb-2">{booking.location || 'Parking Location'}</p>
          {isActive && (
            <div className="inline-flex items-center bg-green-100 text-green-800 px-2 py-1 rounded-lg text-xs font-medium">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              Active
            </div>
          )}
          {!isActive && (
            <div className="inline-flex items-center bg-gray-100 text-gray-700 px-2 py-1 rounded-lg text-xs font-medium">
              Completed
            </div>
          )}
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-green-600">Rs. {booking.price}</div>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center text-sm text-gray-700">
          <MapPin className="w-4 h-4 mr-2 text-gray-400" />
          <span className="font-medium">Slot:</span>
          <span className="ml-2 bg-gray-100 px-2 py-1 rounded text-xs font-medium">
            {booking.slot_number}
          </span>
        </div>
        <div className="flex items-center text-sm text-gray-700">
          <Calendar className="w-4 h-4 mr-2 text-gray-400" />
          <span>{booking.date}</span>
        </div>
        <div className="flex items-center text-sm text-gray-700">
          <Clock className="w-4 h-4 mr-2 text-gray-400" />
          <span>{booking.start_time} - {booking.end_time}</span>
        </div>
      </div>

      {isActive && (
        <div className="flex gap-3">
          <button className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-medium transition-colors flex items-center justify-center">
            <Plus className="w-4 h-4 mr-1" />
            Extend Time
          </button>
          <button className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-medium transition-colors flex items-center justify-center">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )}

      {!isActive && (
        <div className="pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Total Paid</span>
            <span className="text-lg font-bold text-green-600">Rs. {booking.price}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReservationCard;
