const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/Usermodel');

// Generate token function
const generateToken = (user) => {
    return jwt.sign({ _id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// Signup logic
const Signup = async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ status: false, error: 'All fields are required' });
    }

    try {
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({ status: false, message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = await User.create({
            username,
            email,
            password: hashedPassword
        });

        const token = generateToken(newUser);

        // Set cookie here
        res.cookie('token', token, {
            httpOnly: true,
            secure: false, // true in production (if using https)
            sameSite: 'strict',
            path: '/',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        return res.status(201).json({
            status: true,
            message: 'User created successfully',
            data: {
                _id: newUser._id,
                username: newUser.username,
                email: newUser.email
            }
        });

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        });
    }
};

// Login logic
const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ status: false, message: 'All fields are required' });
    }

    try {
        const checkUser = await User.findOne({ email });

        if (!checkUser) {
            return res.status(404).json({ status: false, message: 'User does not exist' });
        }

        const isMatch = await bcrypt.compare(password, checkUser.password);

        if (!isMatch) {
            return res.status(401).json({ status: false, message: 'Incorrect password' });
        }

        const token = generateToken(checkUser);

        // Set cookie here
        res.cookie('token', token, {
            httpOnly: true,
            secure: false, // true in production (if using https)
            sameSite: 'strict',
            path: '/',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });


        return res.status(200).json({
            status: true,
            message: 'User logged in successfully',
            data: {
                _id: checkUser._id,
                username: checkUser.username,
                email: checkUser.email
            }
        });

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        });
    }
};

module.exports = {
    Signup,
    login,
};
