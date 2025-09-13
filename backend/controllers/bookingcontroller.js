const db = require('../Config/db');

/**
 * Validates booking creation input
 * @param {Object} bookingData - Booking data from request body
 * @returns {Object} Validation result with success and message
 */
const validateBookingInput = (bookingData) => {
    const { driver_id, parking_id, slot_number, date, start_time, end_time, total_price } = bookingData;

    if (!driver_id || !parking_id || !slot_number || !date || !start_time || !end_time || !total_price) {
        return { success: false, message: "All fields are required to create a booking" };
    }

    // Validate data types and ranges
    if (isNaN(total_price) || total_price <= 0) {
        return { success: false, message: "Invalid total price" };
    }

    if (isNaN(driver_id) || isNaN(parking_id)) {
        return { success: false, message: "Invalid driver or parking ID" };
    }

    return { success: true };
};

/**
 * Updates available slots count for a parking location
 * @param {number} parkingId - Parking location ID
 * @returns {Promise<boolean>} Success status
 */
const updateAvailableSlots = async (parkingId) => {
    return new Promise((resolve) => {
        db.query("UPDATE parking SET available_slots = available_slots - 1 WHERE id = ?", [parkingId], (err) => {
            if (err) {
                console.error("Warning: Could not update available slots:", err.message);
                resolve(false);
            } else {
                resolve(true);
            }
        });
    });
};

/**
 * Creates a new booking
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const createBooking = async (req, res) => {
    try {
        // Validate input
        const validation = validateBookingInput(req.body);
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: validation.message
            });
        }

        const { driver_id, parking_id, slot_number, date, start_time, end_time, total_price } = req.body;

        // Insert booking into database
        const sql = "INSERT INTO booking (driver_id, parking_id, slot_number, date, start_time, end_time, total_price, status) VALUES (?,?,?,?,?,?,?, 'pending')";

        db.query(sql, [driver_id, parking_id, slot_number, date, start_time, end_time, total_price], async (err, result) => {
            if (err) {
                console.error("Error creating booking:", err.message);
                return res.status(500).json({
                    success: false,
                    message: "Failed to create booking"
                });
            }

            // Update available slots (non-blocking)
            updateAvailableSlots(parking_id);

            res.json({
                success: true,
                bookingId: result.insertId,
                message: "Booking created successfully"
            });
        });
    } catch (error) {
        console.error('Booking creation error:', error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

/**
 * Retrieves booking details by ID
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getBooking = (req, res) => {
    const bookingId = req.params.bookingId;

    // Validate booking ID
    if (!bookingId || isNaN(bookingId)) {
        return res.status(400).json({
            success: false,
            message: "Valid booking ID is required"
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
            console.error("Error fetching booking:", err.message);
            return res.status(500).json({
                success: false,
                message: "Failed to fetch booking details"
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        res.json({
            success: true,
            data: result[0]
        });
    });
};

/**
 * Updates the status of an existing booking
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const updateBookingStatus = (req, res) => {
    const bookingId = req.params.bookingId;
    const { status } = req.body;

    // Validate required fields
    if (!bookingId || isNaN(bookingId)) {
        return res.status(400).json({
            success: false,
            message: "Valid booking ID is required"
        });
    }

    if (!status) {
        return res.status(400).json({
            success: false,
            message: "Status is required to update booking"
        });
    }

    // Validate status values
    const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];
    if (!validStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid status value"
        });
    }

    const sql = "UPDATE booking SET status = ? WHERE id = ?";

    db.query(sql, [status, bookingId], (err, result) => {
        if (err) {
            console.error("Error updating booking:", err.message);
            return res.status(500).json({
                success: false,
                message: "Failed to update booking status"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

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