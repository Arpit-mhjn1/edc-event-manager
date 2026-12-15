const app = require('./src/app');
const pool = require('./src/config/db');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

const verifyDatabaseConnection = async () => {
    try {
        const client = await pool.connect();
        console.log('📦 Connected to PostgreSQL database successfully.');
        client.release();
    } catch (error) {
        console.error('⚠️ Initial database connection check failed:', error.message);
    }
};

// Bind the HTTP port immediately so Render port scan succeeds even if the DB is waking from sleep
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    verifyDatabaseConnection();
});
