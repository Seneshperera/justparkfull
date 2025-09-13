import React from 'react';
import { MapPin } from 'lucide-react';

/**
 * Component to display when there are no active reservations
 */
const EmptyState = () => {
  return (
    <div className="text-center py-12">
      <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
        <MapPin className="w-8 h-8 text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">No Active Reservations</h3>
      <p className="text-gray-600 mb-6">Book a parking spot to get started</p>
      <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium transition-colors">
        Find Parking
      </button>
    </div>
  );
};

export default EmptyState;
