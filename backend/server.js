const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/authroutes');
const parkingRoutes = require('./routes/parkingroutes');
const bookingRoutes = require('./routes/bookingroutes');
const paymentRoutes = require('./routes/paymentroutes');

// Database connection
require('./Config/db');

// Test email configuration
const testEmailConfiguration = () => {
    console.log('🔧 Testing email configuration...');

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    transporter.verify((error, success) => {
        if (error) {
            console.log('❌ Email configuration failed:', error.message);
        } else {
            console.log('✅ Email configuration successful!');
        }
    });
};

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root endpoint
app.get('/', (req, res) => {
    res.json({ 
        success: true, 
        message: 'Welcome to JustPark API',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            parking: '/api/parking',
            booking: '/api/booking',
            payment: '/api/payment'
        }
    });
});

//Routes
 app.use('/api/auth', authRoutes);
 app.use('/api/parking', parkingRoutes);
 app.use('/api/booking', bookingRoutes);
 app.use('/api/payment', paymentRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!'
    });
});

// Handle 404 routes
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`\n🚀 Server running on port ${PORT}`);
    console.log(`🌐 Access: http://localhost:${PORT}`);
    console.log(`📋 API Endpoints:`);
    console.log(`\n🔐 Authentication:`);
    console.log(`  POST /api/auth/register - Register user`);
    console.log(`  POST /api/auth/login - Login user`);
    console.log(`\n🅿️ Parking:`);
    console.log(`  GET  /api/parking/search - Search parking lots`);
    console.log(`  GET  /api/parking/:id - Get parking lot details`);
    console.log(`  POST /api/parking/check-availability - Check slot availability`);
    console.log(`\n📝 Booking:`);
    console.log(`  POST /api/booking/create - Create new booking`);
    console.log(`  GET  /api/booking/:bookingId - Get booking details`);
    console.log(`  PATCH /api/booking/:bookingId/status - Update booking status`);
    console.log(`\n💳 Payment:`);
    console.log(`  POST /api/payment/process - Process payment`);
    console.log(`  GET  /api/payment/:bookingId - Get payment details`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
});