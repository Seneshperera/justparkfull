const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingcontroller');

// Create new booking
router.post('/create', bookingController.createBooking);

// Get all bookings for a user (SPECIFIC ROUTE FIRST)
router.get('/user/:userId', (req, res) => {
    console.log("📋 Getting user bookings");
    
    const userId = req.params.userId;
    const db = require('../Config/db');
    
    const sql = `
        SELECT b.*, p.location, p.title as parking_name 
        FROM booking b 
        LEFT JOIN parking p ON b.parking_id = p.id 
        WHERE b.driver_id = ? 
        ORDER BY b.date DESC, b.start_time DESC
    `;
    
    db.query(sql, [userId], (err, results) => {
        if (err) {
            console.error('❌ Error fetching user bookings:', err);
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        console.log(`✅ Found ${results.length} bookings for user`);
        res.json({
            success: true,
            data: results,
            count: results.length
        });
    });
});

// Get booking details by ID (GENERIC ROUTE LAST)
router.get('/:bookingId', bookingController.getBooking);

// Update booking status
router.patch('/:bookingId/status', bookingController.updateBookingStatus);

module.exports = router;
