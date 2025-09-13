const db = require('../Config/db');

/**
 * Validates parking spot input data
 * @param {Object} spotData - Parking spot data from request body
 * @returns {Object} Validation result with success and message
 */
const validateParkingSpotInput = (spotData) => {
    const {
        title,
        location,
        time,
        date,
        vehicleTypes,
        parkingSpots,
        pricePerHour,
        name,
        email,
        contactNumber
    } = spotData;

    if (!title || !location || !time || !date || !vehicleTypes ||
        !parkingSpots || !pricePerHour || !name || !email || !contactNumber) {
        return { success: false, message: "All fields are required" };
    }

    if (!Array.isArray(vehicleTypes) || vehicleTypes.length === 0) {
        return { success: false, message: "At least one vehicle type must be selected" };
    }

    if (isNaN(parkingSpots) || parkingSpots <= 0) {
        return { success: false, message: "Invalid number of parking spots" };
    }

    if (isNaN(pricePerHour) || pricePerHour <= 0) {
        return { success: false, message: "Invalid price per hour" };
    }

    return { success: true };
};

/**
 * Retrieves landowner dashboard data including stats and parking spots
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getDashboard = (req, res) => {
    const landownerId = req.user.userId;

    // Get parking spots count and stats
    const sql = `
        SELECT
            COUNT(*) as total_spots,
            SUM(available_slots) as available_spots,
            SUM(total_slots - available_slots) as occupied_spots
        FROM parking
        WHERE landowner_id = ? AND status = 'active'
    `;

    db.query(sql, [landownerId], (err, stats) => {
        if (err) {
            console.error("Error fetching dashboard stats:", err.message);
            return res.status(500).json({
                success: false,
                message: "Failed to fetch dashboard data"
            });
        }

        // Get individual parking spots
        const spotsSql = `
            SELECT id, title, location, total_slots, available_slots,
                   (total_slots - available_slots) as occupied_spots,
                   vehicle_types, status, created_at
            FROM parking
            WHERE landowner_id = ? AND status = 'active'
            ORDER BY created_at DESC
        `;

        db.query(spotsSql, [landownerId], (err, spots) => {
            if (err) {
                console.error("Error fetching parking spots:", err.message);
                return res.status(500).json({
                    success: false,
                    message: "Failed to fetch parking spots"
                });
            }

            res.json({
                success: true,
                stats: {
                    totalSpots: stats[0].total_spots || 0,
                    availableSpots: stats[0].available_spots || 0,
                    occupiedSpots: stats[0].occupied_spots || 0
                },
                parkingSpots: spots.map(spot => ({
                    ...spot,
                    vehicleTypes: JSON.parse(spot.vehicle_types || '[]')
                }))
            });
        });
    });
};

/**
 * Adds a new parking spot for the landowner
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const addParkingSpot = (req, res) => {
    const landownerId = req.user.userId;

    // Validate input
    const validation = validateParkingSpotInput(req.body);
    if (!validation.success) {
        return res.status(400).json({
            success: false,
            message: validation.message
        });
    }

    const {
        title,
        location,
        time,
        date,
        vehicleTypes,
        parkingSpots,
        pricePerHour,
        name,
        email,
        contactNumber
    } = req.body;

    const sql = `
        INSERT INTO parking
        (landowner_id, title, location, total_slots, available_slots,
         vehicle_types, price_per_hour, time_slot, available_date,
         contact_name, contact_email, contact_number, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'active')
    `;

    const values = [
        landownerId,
        title,
        location,
        parseInt(parkingSpots),
        parseInt(parkingSpots), // Initially all slots are available
        JSON.stringify(vehicleTypes),
        parseFloat(pricePerHour),
        time,
        date,
        name,
        email,
        contactNumber
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error("Error adding parking spot:", err.message);
            return res.status(500).json({
                success: false,
                message: "Failed to add parking spot"
            });
        }

        res.status(201).json({
            success: true,
            message: "Parking spot added successfully",
            parkingId: result.insertId
        });
    });
};

/**
 * Retrieves detailed information about a specific parking spot including current bookings
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getParkingSpotDetails = (req, res) => {
    const spotId = req.params.spotId;
    const landownerId = req.user.userId;

    // Validate spot ID
    if (!spotId || isNaN(spotId)) {
        return res.status(400).json({
            success: false,
            message: "Valid parking spot ID is required"
        });
    }

    const sql = `
        SELECT * FROM parking
        WHERE id = ? AND landowner_id = ?
    `;

    db.query(sql, [spotId, landownerId], (err, result) => {
        if (err) {
            console.error("Error fetching spot details:", err.message);
            return res.status(500).json({
                success: false,
                message: "Failed to fetch parking spot details"
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Parking spot not found"
            });
        }

        // Get current bookings for this spot
        const bookingsSql = `
            SELECT b.*, u.full_name as driver_name, u.phone_number as driver_phone
            FROM booking b
            JOIN users u ON b.driver_id = u.id
            WHERE b.parking_id = ? AND b.status IN ('confirmed', 'pending')
            ORDER BY b.date DESC, b.start_time DESC
        `;

        db.query(bookingsSql, [spotId], (err, bookings) => {
            if (err) {
                console.error("Error fetching bookings:", err.message);
                // Continue without bookings data
                bookings = [];
            }

            const spot = result[0];
            spot.vehicle_types = JSON.parse(spot.vehicle_types || '[]');

            res.json({
                success: true,
                spot: spot,
                bookings: bookings
            });
        });
    });
};

/**
 * Updates an existing parking spot with new information
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const updateParkingSpot = (req, res) => {
    const spotId = req.params.spotId;
    const landownerId = req.user.userId;
    const updateData = req.body;

    // Validate spot ID
    if (!spotId || isNaN(spotId)) {
        return res.status(400).json({
            success: false,
            message: "Valid parking spot ID is required"
        });
    }

    // Build dynamic update query
    const allowedFields = [
        'title', 'location', 'total_slots', 'vehicle_types',
        'price_per_hour', 'time_slot', 'available_date',
        'contact_name', 'contact_email', 'contact_number', 'status'
    ];

    const updates = [];
    const values = [];

    Object.keys(updateData).forEach(key => {
        if (allowedFields.includes(key)) {
            updates.push(`${key} = ?`);
            if (key === 'vehicle_types' && Array.isArray(updateData[key])) {
                values.push(JSON.stringify(updateData[key]));
            } else {
                values.push(updateData[key]);
            }
        }
    });

    if (updates.length === 0) {
        return res.status(400).json({
            success: false,
            message: "No valid fields to update"
        });
    }

    values.push(spotId, landownerId);

    const sql = `
        UPDATE parking
        SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP
        WHERE id = ? AND landowner_id = ?
    `;

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error("Error updating parking spot:", err.message);
            return res.status(500).json({
                success: false,
                message: "Failed to update parking spot"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Parking spot not found"
            });
        }

        res.json({
            success: true,
            message: "Parking spot updated successfully"
        });
    });
};

/**
 * Deactivates a parking spot (soft delete) after checking for active bookings
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const deleteParkingSpot = (req, res) => {
    const spotId = req.params.spotId;
    const landownerId = req.user.userId;

    // Validate spot ID
    if (!spotId || isNaN(spotId)) {
        return res.status(400).json({
            success: false,
            message: "Valid parking spot ID is required"
        });
    }

    // Check for active bookings before deletion
    const checkBookingsSql = `
        SELECT COUNT(*) as activeBookings
        FROM booking
        WHERE parking_id = ? AND status IN ('confirmed', 'pending')
    `;

    db.query(checkBookingsSql, [spotId], (err, result) => {
        if (err) {
            console.error("Error checking bookings:", err.message);
            return res.status(500).json({
                success: false,
                message: "Failed to check active bookings"
            });
        }

        if (result[0].activeBookings > 0) {
            return res.status(409).json({
                success: false,
                message: "Cannot delete parking spot with active bookings"
            });
        }

        // Soft delete by setting status to inactive
        const deleteSql = `
            UPDATE parking
            SET status = 'inactive', updated_at = CURRENT_TIMESTAMP
            WHERE id = ? AND landowner_id = ?
        `;

        db.query(deleteSql, [spotId, landownerId], (err, result) => {
            if (err) {
                console.error("Error deactivating parking spot:", err.message);
                return res.status(500).json({
                    success: false,
                    message: "Failed to deactivate parking spot"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Parking spot not found"
                });
            }

            res.json({
                success: true,
                message: "Parking spot deactivated successfully"
            });
        });
    });
};

/**
 * Retrieves all bookings for the landowner's parking spots
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getBookings = (req, res) => {
    const landownerId = req.user.userId;

    const sql = `
        SELECT
            b.id, b.slot_number, b.date, b.start_time, b.end_time,
            b.total_price, b.status, b.created_at,
            p.title as parking_title, p.location,
            u.full_name as driver_name, u.phone_number as driver_phone, u.email as driver_email
        FROM booking b
        JOIN parking p ON b.parking_id = p.id
        JOIN users u ON b.driver_id = u.id
        WHERE p.landowner_id = ?
        ORDER BY b.created_at DESC
    `;

    db.query(sql, [landownerId], (err, result) => {
        if (err) {
            console.error("Error fetching bookings:", err.message);
            return res.status(500).json({
                success: false,
                message: "Failed to fetch bookings"
            });
        }

        res.json({
            success: true,
            bookings: result
        });
    });
};

module.exports = {
    getDashboard,
    addParkingSpot,
    getParkingSpotDetails,
    updateParkingSpot,
    deleteParkingSpot,
    getBookings
};