const db = require('../Config/db');

// Search parking
const searchParking = (req, res) => {
    console.log("🔍 Searching for parking");
    
    const { area, date, fromTime, toTime } = req.query;

    // Validate required field
    if (!area) {
        return res.status(400).json({
            success: false,
            message: "Area parameter is required for search"
        });
    }

    // Simple filter: location contains area and available slots > 0
    // Note: For a real application, you would want to check availability based on date and time
    const sql = "SELECT * FROM parking WHERE location LIKE ? AND available_slots > 0";
    
    db.query(sql, [`%${area}%`], (err, results) => {
        if (err) {
            console.error("❌ Error searching parking:", err);
            return res.status(500).json({ 
                success: false,
                error: "Database error occurred while searching parking",
                details: err.message 
            });
        }

        console.log(`✅ Found ${results.length} parking spaces`);
        res.json({
            success: true,
            data: results,
            count: results.length,
            searchParams: {
                area,
                date,
                fromTime,
                toTime
            }
        });
    });
};

// Get all parking spaces
const getAllParking = (req, res) => {
    console.log("📋 Getting all parking spaces");
    
    const sql = "SELECT * FROM parking ORDER BY location";
    
    db.query(sql, (err, results) => {
        if (err) {
            console.error("❌ Error fetching parking:", err);
            return res.status(500).json({ error: err.message });
        }

        console.log(`✅ Found ${results.length} parking spaces`);
        res.json({
            success: true,
            data: results
        });
    });
};

// Get parking by ID
const getParkingById = (req, res) => {
    console.log("🎯 Getting parking by ID");
    
    const parkingId = req.params.parkingId;
    const sql = "SELECT * FROM parking WHERE id = ?";
    
    db.query(sql, [parkingId], (err, results) => {
        if (err) {
            console.error("❌ Error fetching parking:", err);
            return res.status(500).json({ 
                success: false,
                error: err.message 
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Parking space not found"
            });
        }

        console.log("✅ Parking space found");
        res.json({
            success: true,
            data: results[0]
        });
    });
};

// Check parking availability
const checkAvailability = (req, res) => {
    console.log("⏰ Checking parking availability");
    
    const { parking_id, date, start_time, end_time } = req.body;
    
    // Simple availability check - just check if slots are available
    const sql = "SELECT available_slots FROM parking WHERE id = ?";
    
    db.query(sql, [parking_id], (err, results) => {
        if (err) {
            console.error("❌ Error checking availability:", err);
            return res.status(500).json({ error: err.message });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Parking space not found"
            });
        }

        const availableSlots = results[0].available_slots;
        const isAvailable = availableSlots > 0;

        console.log(`✅ Availability checked: ${isAvailable ? 'Available' : 'Not available'}`);
        
        res.json({
            success: true,
            available: isAvailable,
            availableSlots: availableSlots,
            message: isAvailable ? "Parking is available" : "No slots available"
        });
    });
};

module.exports = {
    searchParking,
    getAllParking,
    getParkingById,
    checkAvailability
};