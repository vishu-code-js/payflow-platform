const { handleWebhook } = require('../controllers/webhookController');
const express = require('express');


const router = express.Router();


router.post('/create-payment', handleWebhook);

module.exports = router;