const Payment = require('../models/Payments');
const crypto = require('crypto');

const handleWebhook = async (req, res) => {
    const secret = process.env.RAZORPAY_KEY_SECRET;
    const signature = req.headers['x-razorpay-signature'];
    const body = req.body;

    const expectedSignature = crypto.createHmac('sha256', secret).update(body).digest('hex');

    if (signature !== expectedSignature) {
        return res.status(400).json({ message: 'Invalid signature' });
    }

    const event = JSON.parse(body);

    if (event.event === 'payment.captured') {
        const paymentId = event.payload.payment.entity.id;
        const razorpayOrderId = event.payload.payment.entity.order_id;

        try {
            const payment = await Payment.findOne({ razorpayOrderId });
            if (payment) {
                payment.status = 'captured';
                payment.razorpayPaymentId = paymentId;
                await payment.save();
                res.status(200).json({ message: 'Payment captured successfully' });
            } else {
                res.status(404).json({ message: 'Payment not found' });
            }
        } catch (error) {
            console.error('Error processing webhook:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    } if(event.event === 'payment.failed') {
        const razorpayOrderId = event.payload.payment.entity.order_id;

        try {
            const payment = await Payment.findOne({ razorpayOrderId });
            if (payment) {
                payment.status = 'failed';
                await payment.save();
                res.status(200).json({ message: 'Payment failed' });
            } else {
                res.status(404).json({ message: 'Payment not found' });
            }
        } catch (error) {
            console.error('Error processing webhook:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    } else {
        res.status(200).json({ message: 'Event ignored' });
    }

}

module.exports = {
    handleWebhook
};