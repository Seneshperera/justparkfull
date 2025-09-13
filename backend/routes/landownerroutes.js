const express = require('express');
const router = express.Router();
const landownerController = require('../controllers/landownerController');
const spotManagementController = require('../controllers/spotmanagmentcontroller');
const authMiddleware = require('../middlewares/authmiddleware');

// Apply authentication middleware to all routes
router.use(authMiddleware.verifyToken);
router.use(authMiddleware.requireRole(['landowner']));

// Dashboard routes
router.get('/dashboard', landownerController.getDashboard);

// Parking spot management routes
router.post('/parking/add', landownerController.addParkingSpot);
router.get('/parking/:spotId', landownerController.getParkingSpotDetails);
router.put('/parking/:spotId', landownerController.updateParkingSpot);
router.delete('/parking/:spotId', landownerController.deleteParkingSpot);

// Individual spot management routes
router.get('/spot-management/:parkingId', spotManagementController.getSpotManagement);
router.post('/spot-management/update-status', spotManagementController.updateSpotStatus);

// Booking management routes
router.get('/bookings', landownerController.getBookings);

// Analytics routes
router.get('/analytics/revenue', spotManagementController.getRevenueAnalytics);

// Test route
router.get('/test', (req, res) => {
    res.json({
        success: true,
        message: 'Landowner routes working!',
        user: req.user
    });
});

module.exports = router;