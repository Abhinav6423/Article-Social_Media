const express = require('express');
const app = express();
const User = require('../models/Usermodel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');


const verifyToken = async (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ status: false, message: 'Unauthorized' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded._id);

        if (!user) {
            return res.status(401).json({ status: false, message: 'Unauthorized' });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error(error);
        return res.status(401).json({ status: false, message: 'Unauthorized' });
    }
}

module.exports = { verifyToken }