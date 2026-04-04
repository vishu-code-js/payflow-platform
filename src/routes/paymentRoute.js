const {createPayment} = require('../controllers/paymentController');
const express = require('express');
const router = express.Router();
const validateApiKey = require('../middleware/validateApiKey');

router.post('/create-payment', validateApiKey, createPayment);

module.exports = router;