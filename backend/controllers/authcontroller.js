const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../Config/db');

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

            const insertUserSql = "INSERT INTO users (full_name, email, nic, phone_number, user_type, password) VALUES (?, ?, ?, ?, ?, ?)";
            console.log("Inserting new user into database");
            db.query(insertUserSql, [full_name, email, nic, phone_number, user_type, hashedPassword], (err, result) => {
                if (err) {
                    console.error("Error inserting user into database:", err);
                    return res.status(500).json({
                        success: false,
                        message: "Failed to create user"
                        
                    });
                }

                console.log("User registered successfully");

                // Create JWT token
                const jwtSecret = process.env.JWT_SECRET ||"temporary_secret";
                console.log("Creating JWT token");
                const token = jwt.sign(
                    { 
                        userId: result.insertId, 
                        email: email,
                        userType: user_type 
                    },
                    process.env.JWT_SECRET,
                    { expiresIn: "24h" }
                );
                // Send response with dashboard URL
                let dashboardUrl = "";
                if (user_type === "Driver") {
                    dashboardUrl = "/dashboard/driver";
                } else if (user_type === "Landowner") {
                    dashboardUrl = "/dashboard/landowner";
                }

                console.log("Registration successful, sending response");

                res.status(201).json({
                    success: true,
                    message: "User registered successfully",
                    token: token,
                    dashboardUrl: dashboardUrl,
                    user: {
                        id: result.insertId,
                        full_name: full_name,
                        email: email,
                        user_type: user_type
                    }
                });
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
                process.env.JWT_SECRET,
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

module.exports = {
    register: exports.register,
    login: loginUser
};
            