const db = require('../Config/db');

// Create new booking
const createBooking = (req, res) => {
    console.log("📝 Creating new booking");
    
    const { driver_id, parking_id, slot_number, date, start_time, end_time, total_price } = req.body;

    // Validate required fields
    if (!driver_id || !parking_id || !slot_number || !date || !start_time || !end_time || !total_price) {
        return res.status(400).json({
            success: false,
            message: "All fields are required to create a booking"
        });
    }

    // Insert booking into database
    const sql = "INSERT INTO booking (driver_id, parking_id, slot_number, date, start_time, end_time, total_price, status) VALUES (?,?,?,?,?,?,?, 'pending')";
    
    db.query(sql, [driver_id, parking_id, slot_number, date, start_time, end_time, total_price], (err, result) => {
        if (err) {
            console.error("❌ Error creating booking:", err);
            return res.status(500).json({ 
                success: false,
                error: "Database error occurred while creating booking",
                details: err.message 
            });
        }

        console.log("✅ Booking created successfully");

        // Update available slots
        db.query("UPDATE parking SET available_slots = available_slots - 1 WHERE id = ?", [parking_id], (err) => {
            if (err) {
                console.error("⚠️ Warning: Could not update available slots:", err);
            }
        });

        res.json({ 
            success: true, 
            bookingId: result.insertId,
            message: "Booking created successfully"
        });
    });
};

// Get booking details
const getBooking = (req, res) => {
    console.log("📖 Getting booking details");
    
    const bookingId = req.params.bookingId;
    
    // Validate booking ID
    if (!bookingId) {
        return res.status(400).json({
            success: false,
            message: "Booking ID is required"
        });
    }

    const sql = `
        SELECT b.*, p.location, p.title as parking_name 
        FROM booking b 
        LEFT JOIN parking p ON b.parking_id = p.id 
        WHERE b.id = ?
    `;
    
    db.query(sql, [bookingId], (err, result) => {
        if (err) {
            console.error("❌ Error fetching booking:", err);
            return res.status(500).json({ 
                success: false, 
                error: "Database error occurred while fetching booking",
                details: err.message 
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        console.log("✅ Booking found");
        res.json({
            success: true,
            data: result[0]
        });
    });
};

// Update booking status
const updateBookingStatus = (req, res) => {
    console.log("🔄 Updating booking status");
    
    const bookingId = req.params.bookingId;
    const { status } = req.body;

    // Validate required fields
    if (!bookingId) {
        return res.status(400).json({
            success: false,
            message: "Booking ID is required"
        });
    }

    if (!status) {
        return res.status(400).json({
            success: false,
            message: "Status is required to update booking"
        });
    }

    const sql = "UPDATE booking SET status = ? WHERE id = ?";
    
    db.query(sql, [status, bookingId], (err, result) => {
        if (err) {
            console.error("❌ Error updating booking:", err);
            return res.status(500).json({ 
                success: false, 
                error: "Database error occurred while updating booking status",
                details: err.message 
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        console.log("✅ Booking status updated");
        res.json({
            success: true,
            message: "Booking status updated successfully"
        });
    });
};

module.exports = {
    createBooking,
    getBooking,
    updateBookingStatus
};