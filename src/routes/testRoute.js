const express = require('express');
const router = express.Router();
const protectRoute = require('../middleware/protectRoute');


router.get('/testroute', protectRoute, (req, res) => {
    res.json({ message: 'This is a test route for checking the authentication middleware' });
});

module.exports = router;