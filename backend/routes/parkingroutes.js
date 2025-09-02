const express = require('express');
const router = express.Router();
const parkingController = require('../controllers/parkingcontroller');

// Search parking spaces
router.get('/search', parkingController.searchParking);

// Get all parking spaces
router.get('/', parkingController.getAllParking);

// Get parking space by ID
router.get('/:parkingId', parkingController.getParkingById);

// Check parking availability
router.post('/check-availability', parkingController.checkAvailability);

module.exports = router;
