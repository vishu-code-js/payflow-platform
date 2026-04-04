const userSchema = require('../models/User');
const bcrypt = require('bcrypt');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

 
const signup = async (req, res) => {
    const { name, email, password } = req.body;

    const generateApiKey = () => {
        return 'pk_test_' + crypto.randomBytes(32).toString('hex');
    }

    try {
        // Check if user already exists
        const existingUser = await userSchema.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        // Hash the password
        const hasedPassword = bcrypt.hashSync(password, 10);

        // Create new user or you can also use userSchema.create() method to create and save in one step.
        const newUser = new userSchema({
            name,
            email,
            password: hasedPassword,
            apiKey: generateApiKey()
        });

        // Save user to database
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully', apiKey: newUser.apiKey });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        // Check if user exists
        const user = await userSchema.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        // Compare passwords 
        const isPasswordValid = bcrypt.compareSync(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        // Generate JWT token
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.status(200).json({ message: 'Login successful', token });

    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports = {
    signup,
    login
};