require('dotenv').config();
const express = require('express');
const cors = require('cors');
const yieldRoutes = require('./routes/yieldRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', yieldRoutes);

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        service: 'DeFi Yield Switcher'
    });
});

// Root route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to DeFi Auto Yield Switcher Backend',
        endpoints: {
            health: 'GET /health',
            yields: 'GET /api/yields'
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`\n========================================`);
    console.log(`DeFi Yield Switcher Backend Running`);
    console.log(`Port: ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`========================================\n`);
});

module.exports = app;
