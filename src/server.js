const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/connectDB');
const authRoute = require('./routes/authRoute');
const testRoute = require('./routes/testRoute');
const paymentRoute = require('./routes/paymentRoute');
const webhookRoute = require('./routes/webhookRoutes');


const app = express();

app.use('/api/webhook', express.raw({ type: 'application/json' }), webhookRoute);
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('API is running...');
});

app.use('/api/auth', authRoute);
app.use('/api', testRoute);
app.use('/api/payments', paymentRoute);

const PORT = process.env.DEVELOPMENT_PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}).catch((error) => {
    console.error('Failed to connect to the database:', error);
});