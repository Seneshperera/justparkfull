import React from 'react';
import ReservationCard from './ReservationCard';

/**
 * Component to display a list of reservations
 * @param {Array} reservations - Array of booking objects
 * @param {string} title - Title for the section
 * @param {boolean} isActive - Whether these are active reservations
 */
const ReservationList = ({ reservations, title, isActive }) => {
  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
        <span className={`bg-${isActive ? 'green' : 'gray'}-100 text-${isActive ? 'green' : 'gray'}-700 px-3 py-1 rounded-full text-sm font-medium`}>
          {reservations.length} {isActive ? 'Active' : 'Completed'}
        </span>
      </div>

      <div className={`grid grid-cols-1 ${isActive ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} gap-6`}>
        {reservations.map((booking) => (
          <ReservationCard
            key={booking.id}
            booking={booking}
            isActive={isActive}
          />
        ))}
      </div>
    </div>
  );
};

export default ReservationList;
