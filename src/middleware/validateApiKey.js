const User = require('../models/User');


const validateApiKey = async (req, res, next) => {
    const apiKey = req.headers['x-api-key'];

    if (!apiKey) {
        return res.status(401).json({ message: 'API key is missing' });
    }

    try {
        const user = await User.findOne({ apiKey });
        if (!user) {
            return res.status(401).json({ message: 'Invalid API key' });
        }
        // Attaching user ID to request object for further use
        req.userId = user._id;
        next();
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports = validateApiKey;