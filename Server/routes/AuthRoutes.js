const express = require('express');
const router = express.Router();
const User = require('../models/Usermodel');
const { verifyToken } = require('../middlewares/Authmiddleware');

const { Signup, login } = require('../controllers/Authcontroller');


router.post('/signup', Signup);

router.post('/login', login);

router.get('/logout', (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: false,
        sameSite: 'strict',
        path: '/'
    });

    res.status(200).json({ status: true, message: 'Logout successful' });
});


router.get('/profile', verifyToken, (req, res) => {
    res.status(200).json(
        {
            status: true, message: 'Profile fetched successfully', User: req.user
        }
    );
})

module.exports = router
