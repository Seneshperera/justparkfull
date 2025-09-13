import { useState, useEffect } from 'react';
import axios from 'axios';

/**
 * Custom hook to fetch and manage user bookings
 * @returns {Object} - { activeReservations, reservationHistory, loading, error }
 */
const useBookings = () => {
  const [activeReservations, setActiveReservations] = useState([]);
  const [reservationHistory, setReservationHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        // Get token from localStorage
        const token = localStorage.getItem('token');
        if (!token) {
          setError('Please login to view your dashboard');
          setLoading(false);
          return;
        }

        // Decode JWT token to get userId
        const payload = JSON.parse(atob(token.split('.')[1]));
        const userId = payload.userId;

        // Fetch bookings from API
        const response = await axios.get(`http://localhost:5000/api/booking/user/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.data.success) {
          const bookings = response.data.data;
          const now = new Date();

          // Separate active and completed bookings
          const active = bookings.filter(booking =>
            new Date(booking.date + ' ' + booking.end_time) > now
          );
          const history = bookings.filter(booking =>
            new Date(booking.date + ' ' + booking.end_time) <= now
          );

          setActiveReservations(active);
          setReservationHistory(history);
        } else {
          setError('Failed to load bookings');
        }
      } catch (err) {
        console.error('Error fetching bookings:', err);
        setError('Failed to load bookings');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  return { activeReservations, reservationHistory, loading, error };
};

export default useBookings;
