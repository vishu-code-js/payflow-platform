const paymentSchema = require('../models/Payments');

const createPayment = async (req, res) => {
    const { amount, customerName, customerEmail } = req.body;

    try {
        const payment = new paymentSchema({
            user: req.userId,
            amount,
            customerName,
            customerEmail
        });
        await payment.save();
        res.status(201).json({ message: 'Payment created successfully', payment });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports = {
    createPayment
};