import React from 'react';
import Navbar from './navbar.jsx';
import ReservationList from './ReservationList.jsx';
import EmptyState from './EmptyState.jsx';
import useBookings from './useBookings.js';

/**
 * Main dashboard component for drivers to view their parking reservations
 * Displays active reservations and booking history
 */
const DriverDashboard = () => {
  // Use custom hook to fetch booking data
  const { activeReservations, reservationHistory, loading, error } = useBookings();

  return (
    <div>
      <Navbar />
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Driver Dashboard</h1>
          <p className="text-gray-600">Manage your parking reservations and view your history</p>
        </div>

        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading your reservations...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded mb-8">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Active Reservations Section */}
            {activeReservations.length > 0 && (
              <ReservationList
                reservations={activeReservations}
                title="Active Reservations"
                isActive={true}
              />
            )}

            {/* Reservation History Section */}
            <ReservationList
              reservations={reservationHistory}
              title="Reservation History"
              isActive={false}
            />

            {/* Empty state for when there are no active reservations */}
            {activeReservations.length === 0 && <EmptyState />}
          </>
        )}
      </div>
    </div>
    </div>
  );
};

export default DriverDashboard;