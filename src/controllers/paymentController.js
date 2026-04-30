const paymentSchema = require('../models/Payments');
const razorpayInstance = require('../config/razorPayConfig');

const createPayment = async (req, res) => {
    const { amount, customerName, customerEmail } = req.body;

    const options = {
        amount: amount * 100, // Convert to paise
        currency: 'INR',
        receipt: `receipt_${Date.now()}`
    }

    try {
        const razorpayOrder = await razorpayInstance.orders.create(options);
        const payment = new paymentSchema({
            user: req.userId,
            amount,
            customerName,
            customerEmail,
            status: 'pending',
            razorpayOrderId: razorpayOrder.id
        });
        await payment.save();
        res.status(201).json({
            message: 'Payment initiated successfully',
            orderId: razorpayOrder.id,
            amount: options.amount,
            currency: options.currency,
            key: process.env.RAZORPAY_KEY_ID
        });
    } catch (error) {
        console.error('Error creating payment:', error);
        res.status(500).json({ message: error.message || 'Internal server error' });
    }
};

module.exports = {
    createPayment
};