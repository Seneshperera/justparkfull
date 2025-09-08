const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../Config/db');
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

exports.register = (req, res) => {
    console.log("Registration attempt started");
    console.log("Received data:", req.body);

    const { full_name, email, nic, phone_number, user_type, password, confirm_password } = req.body;
    if (!full_name || !email || !nic || !phone_number || !user_type || !password || !confirm_password) {
        console.log("Registration failed: Missing fields");
        return res.status(400).json({ 
            success: false,
            message: 'All fields are required' });
    }

    if (password !== confirm_password) {
        console.log("Registration failed: Passwords do not match");
        return res.status(400).json({
            success: false,
            message: 'Passwords do not match' });
    }

    if (!["municipal", "driver", "landowner", "Driver", "Landowner"].includes(user_type)) {
        console.log("Registration failed: Invalid user type");
        return res.status(400).json({
            success: false,
            message: 'Invalid user type' });
    }
    console.log("All Validation checks passed");

    const checkUserSql = "SELECT * FROM users WHERE email = ? OR nic = ?";
    console.log("Checking if user already exists");
    db.query(checkUserSql, [email, nic], (err, result) => {
        if (err) {
            console.error("Database error:", err);
            return res.status(500).json({
                success: false,
                message: "Database error"
            });
        }

        if (result.length > 0) {
            console.log("Registration failed: User already exists");
            return res.status(400).json({
                success: false,
                message: "User already exists with this email or NIC"
            });
        }

        const saltRounds = 10;
        bcrypt.hash(password, saltRounds, (err, hashedPassword) => {
            if (err){
                console.error("Error hashing password:", err);
                return res.status(500).json({
                    success: false,
                    message: "Error hashing password"
                });
            }

            console.log("Password hashed successfully");

            // Create JWT token with registration data
            const registrationData = {
                full_name,
                email,
                nic,
                phone_number,
                user_type,
                password: hashedPassword
            };

            const jwtSecret = process.env.JWT_SECRET || "temporary_secret";
            const verificationToken = jwt.sign(registrationData, jwtSecret, { expiresIn: '24h' });

            console.log("Registration data prepared, sending verification email");

            // Send verification email
            console.log("Setting up email transporter with Gmail SMTP...");
            const transporter = nodemailer.createTransport({
                host: 'smtp.gmail.com',
                port: 587,
                secure: false, // true for 465, false for other ports
                auth: {
                    user: process.env.EMAIL_USER, // your email
                    pass: process.env.EMAIL_PASS  // your email password or app password
                },
                tls: {
                    rejectUnauthorized: false
                },
                connectionTimeout: 10000, // 10 seconds
                greetingTimeout: 10000, // 10 seconds
                socketTimeout: 10000 // 10 seconds
            });

            console.log("Email transporter configuration:");
            console.log("- Host: smtp.gmail.com");
            console.log("- Port: 587");
            console.log("- Secure: false");
            console.log("- Email User:", process.env.EMAIL_USER ? "Set" : "NOT SET");
            console.log("- Email Pass:", process.env.EMAIL_PASS ? "Set" : "NOT SET");

            // Test the connection
            transporter.verify((error, success) => {
                if (error) {
                    console.error('SMTP Connection test failed:', error);
                } else {
                    console.log('SMTP Connection test successful');
                }
            });

            const verifyUrl = `http://localhost:5000/api/auth/verify-email?token=${verificationToken}&email=${encodeURIComponent(email)}`;

            // Read and process the HTML email template - Try simple template first
            const simpleTemplatePath = path.resolve(__dirname, '../utils/verificationEmailTemplate_simple.html');
            const complexTemplatePath = path.resolve(__dirname, '../utils/verificationEmailTemplate.html');

            console.log('🔍 Template paths:');
            console.log('  - Simple:', simpleTemplatePath);
            console.log('  - Complex:', complexTemplatePath);
            console.log('📁 Current directory (__dirname):', __dirname);

            let emailHtml;
            let templateUsed = 'none';

            try {
                // Try simple template first
                if (fs.existsSync(simpleTemplatePath)) {
                    console.log('📖 Attempting to read simple template file...');
                    emailHtml = fs.readFileSync(simpleTemplatePath, 'utf8');
                    templateUsed = 'simple';

                    // Verify template contains expected placeholders
                    const hasUserName = emailHtml.includes('{{USER_NAME}}');
                    const hasVerificationUrl = emailHtml.includes('{{VERIFICATION_URL}}');
                    const hasUserEmail = emailHtml.includes('{{USER_EMAIL}}');

                    console.log('🔍 Simple template validation:');
                    console.log('  - Contains {{USER_NAME}}:', hasUserName);
                    console.log('  - Contains {{VERIFICATION_URL}}:', hasVerificationUrl);
                    console.log('  - Contains {{USER_EMAIL}}:', hasUserEmail);

                    if (!hasUserName || !hasVerificationUrl || !hasUserEmail) {
                        console.warn('⚠️  Simple template missing expected placeholders, trying complex template');
                        throw new Error('Simple template missing required placeholders');
                    }
                } else {
                    console.log('⚠️  Simple template not found, trying complex template');
                    throw new Error('Simple template not found');
                }
            } catch (simpleError) {
                console.log('⚠️  Simple template failed, trying complex template...');
                try {
                    if (fs.existsSync(complexTemplatePath)) {
                        console.log('📖 Attempting to read complex template file...');
                        emailHtml = fs.readFileSync(complexTemplatePath, 'utf8');
                        templateUsed = 'complex';

                        // Verify template contains expected placeholders
                        const hasUserName = emailHtml.includes('{{USER_NAME}}');
                        const hasVerificationUrl = emailHtml.includes('{{VERIFICATION_URL}}');
                        const hasUserEmail = emailHtml.includes('{{USER_EMAIL}}');

                        console.log('🔍 Complex template validation:');
                        console.log('  - Contains {{USER_NAME}}:', hasUserName);
                        console.log('  - Contains {{VERIFICATION_URL}}:', hasVerificationUrl);
                        console.log('  - Contains {{USER_EMAIL}}:', hasUserEmail);

                        if (!hasUserName || !hasVerificationUrl || !hasUserEmail) {
                            console.warn('⚠️  Complex template missing expected placeholders, using fallback');
                            throw new Error('Complex template missing required placeholders');
                        }
                    } else {
                        console.error('❌ Complex template file does not exist at path:', complexTemplatePath);
                        throw new Error('Complex template file not found');
                    }
                } catch (complexError) {
                    console.error('❌ Both templates failed to load');
                    console.error('📋 Simple template error:', simpleError.message);
                    console.error('📋 Complex template error:', complexError.message);

                    console.log('📂 Available files in utils directory:');
                    try {
                        const utilsFiles = fs.readdirSync(path.resolve(__dirname, '../utils'));
                        console.log('   ', utilsFiles);
                    } catch (dirError) {
                        console.error('❌ Could not list utils directory:', dirError.message);
                    }

                    // Fallback to simple HTML if both templates fail to load
                    emailHtml = `<p>Click <a href="${verifyUrl}">here</a> to verify your email and complete your registration.</p>`;
                    templateUsed = 'fallback';
                    console.log('🔄 Using fallback HTML template');
                }
            }

            console.log('✅ Template loaded successfully');
            console.log('📋 Template used:', templateUsed);
            console.log('📏 Template length:', emailHtml.length);
            console.log('📄 First 200 chars:', emailHtml.substring(0, 200));

            // Replace placeholders with actual values
            emailHtml = emailHtml.replace(/{{USER_NAME}}/g, full_name);
            emailHtml = emailHtml.replace(/{{VERIFICATION_URL}}/g, verifyUrl);
            emailHtml = emailHtml.replace(/{{USER_EMAIL}}/g, email);

            console.log('Final email HTML length:', emailHtml.length);
            console.log('Email HTML preview (first 500 chars):', emailHtml.substring(0, 500));

            // Create plain text version
            const textContent = `Welcome to JustPark.lk, ${full_name}!

Thank you for joining our community! We're excited to help you find and manage parking spaces effortlessly across Sri Lanka.

To complete your registration and unlock access to your personalized dashboard, please verify your email address by clicking the link below:

${verifyUrl}

This verification link will expire in 24 hours for your security. After verification, you'll be automatically logged in and redirected to your dashboard!

If you didn't create an account with JustPark.lk, please ignore this email.

Best regards,
JustPark.lk Team`;

            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: email,
                subject: 'Verify your email for JustPark.lk',
                html: emailHtml,
                text: textContent
            };

            console.log('📧 Email configuration:');
            console.log('  - From:', mailOptions.from);
            console.log('  - To:', mailOptions.to);
            console.log('  - Subject:', mailOptions.subject);
            console.log('  - HTML length:', mailOptions.html.length);
            console.log('  - Text length:', mailOptions.text.length);
            console.log('  - Template used:', templateUsed);
            console.log('  - Contains JustPark.lk branding:', emailHtml.includes('JustPark.lk') ? 'YES' : 'NO');
            console.log('  - Contains verification URL:', emailHtml.includes(verifyUrl) ? 'YES' : 'NO');
            console.log('  - Contains user name:', emailHtml.includes(full_name) ? 'YES' : 'NO');

            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.error('❌ Error sending verification email:', error);
                    console.error('📋 Error details:', error.message);
                    return res.status(500).json({
                        success: false,
                        message: "Failed to send verification email"
                    });
                } else {
                    console.log('✅ Verification email sent successfully');
                    console.log('📬 Email response:', info.response);
                    console.log('📧 Message ID:', info.messageId);
                }
            });

            console.log("Verification email sent successfully");

            res.status(200).json({
                success: true,
                message: "Please check your email and verify your account to complete registration.",
                requiresVerification: true
            });
        });
    });
}

const loginUser = (req, res) => {
    console.log("Login attempt started");
    console.log('Login data received:', {email: req.body.email});
    const { email, password } = req.body;
    if (!email || !password) {
        console.log("Login failed: Missing email or password");
        return res.status(400).json({
            success: false,
            message: 'Email and password are required'
        });
    }
    const findUserSql = "SELECT * FROM users WHERE email = ?";
    console.log("Searching for user in database",email);
    db.query(findUserSql, [email], (err, result) => {
        if (err) {
            console.error("Database error:", err);
            return res.status(500).json({
                success: false,
                message: "Database error"
            });
        }
        if (result.length === 0) {
            console.log("Login failed: User not found",email);
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }
        console.log("User found in database", result[0].email);

        const user = result[0];
        if (!user.is_verified) {
            return res.status(403).json({
                success: false,
                message: "Please verify your email before logging in."
            });
        }
        bcrypt.compare(password, user.password, (err, isMatch) => {
            if (err) {
                console.error("Error comparing passwords:", err);
                return res.status(500).json({
                    success: false,
                    message: "Error comparing passwords"
                });
            }
            if (!isMatch) {
                console.log("Login failed: Invalid password for user");
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password"
                });
            }
            console.log("Password matched for user", user.email);
            const jwtSecret = process.env.JWT_SECRET || "temporary_secret";
            const token = jwt.sign(
                {
                    userId: user.id,
                    email: user.email,
                    userType: user.user_type
                },
                jwtSecret,
                { expiresIn: "24h" }
            );

            // Set dashboardUrl based on user type
            let dashboardUrl = "";
            if (user.user_type.toLowerCase() === 'driver') {
                dashboardUrl = "/search";
            } else if (user.user_type.toLowerCase() === 'landowner') {
                dashboardUrl = "/dashboard/landowner";
            } else if (user.user_type.toLowerCase() === 'municipal') {
                dashboardUrl = "/dashboard/municipal";
            }
            console.log("Login successful, sending response");

            res.status(200).json({
                success: true,
                message: "Login successful",
                token: token,
                dashboardUrl: dashboardUrl,
                user: {
                    id: user.id,
                    full_name: user.full_name,
                    email: user.email,
                    user_type: user.user_type
                }
            });
        });
    });
}

const verifyEmail = (req, res) => {
    const { token, email } = req.query;
    if (!token || !email) {
        return res.status(400).send(`
            <html>
            <head><title>Verification Failed</title></head>
            <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
                <h2>Invalid Verification Link</h2>
                <p>The verification link is invalid or expired.</p>
                <a href="http://localhost:3000/login" style="color: #007bff; text-decoration: none;">Go to Login</a>
            </body>
            </html>
        `);
    }

    // Verify JWT token
    const jwtSecret = process.env.JWT_SECRET || "temporary_secret";
    let decoded;
    try {
        decoded = jwt.verify(token, jwtSecret);
    } catch (err) {
        console.error("JWT verification failed:", err);
        return res.status(400).send(`
            <html>
            <head><title>Verification Failed</title></head>
            <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
                <h2>Verification Failed</h2>
                <p>The verification link is invalid or expired.</p>
                <a href="http://localhost:3000/login" style="color: #007bff; text-decoration: none;">Go to Login</a>
            </body>
            </html>
        `);
    }

    // Check if email matches
    if (decoded.email !== email) {
        return res.status(400).send(`
            <html>
            <head><title>Verification Failed</title></head>
            <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
                <h2>Verification Failed</h2>
                <p>The verification link is invalid.</p>
                <a href="http://localhost:3000/login" style="color: #007bff; text-decoration: none;">Go to Login</a>
            </body>
            </html>
        `);
    }

    // Insert user into database
    const insertUserSql = "INSERT INTO users (full_name, email, nic, phone_number, user_type, password, is_verified) VALUES (?, ?, ?, ?, ?, ?, 1)";
    db.query(insertUserSql, [decoded.full_name, decoded.email, decoded.nic, decoded.phone_number, decoded.user_type, decoded.password], (err, result) => {
        if (err) {
            console.error("Error inserting user after verification:", err);
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).send(`
                    <html>
                    <head><title>Verification Failed</title></head>
                    <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
                        <h2>Verification Failed</h2>
                        <p>This email is already registered and verified.</p>
                        <a href="http://localhost:3000/login" style="color: #007bff; text-decoration: none;">Go to Login</a>
                    </body>
                    </html>
                `);
            }
            return res.status(500).send(`
                <html>
                <head><title>Verification Error</title></head>
                <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
                    <h2>Verification Error</h2>
                    <p>There was an error completing your registration. Please try again.</p>
                    <a href="http://localhost:3000/login" style="color: #007bff; text-decoration: none;">Go to Login</a>
                </body>
                </html>
            `);
        }

        console.log("User registered successfully after verification");

        // Get the inserted user ID
        const userId = result.insertId;

        // Generate JWT token for automatic login
        const jwtSecret = process.env.JWT_SECRET || "temporary_secret";
        const token = jwt.sign(
            {
                userId: userId,
                email: decoded.email,
                userType: decoded.user_type
            },
            jwtSecret,
            { expiresIn: "24h" }
        );

        // Determine dashboard URL based on user type
        const userType = decoded.user_type.toLowerCase();
        let dashboardUrl = "";
        if (userType === 'driver') {
            dashboardUrl = "/search";
        } else if (userType === 'landowner') {
            dashboardUrl = "/dashboard/landowner";
        } else if (userType === 'municipal') {
            dashboardUrl = "/dashboard/municipal";
        } else {
            dashboardUrl = "/login"; // fallback
        }

        // Redirect to verification success page with token and dashboard URL for automatic login
        const redirectUrl = `http://localhost:3000/verification-success?token=${encodeURIComponent(token)}&dashboardUrl=${encodeURIComponent(dashboardUrl)}`;
        res.redirect(redirectUrl);
    });
};

module.exports = {
    register: exports.register,
    login: loginUser,
    verifyEmail: verifyEmail
};
            