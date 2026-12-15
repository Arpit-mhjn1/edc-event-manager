const dns = require('dns');
const { Pool } = require('pg');
require('dotenv').config();

// Prefer IPv4 on cloud containers (prevents long IPv6/Happy Eyeballs stalls to remote DBs)
if (typeof dns.setDefaultResultOrder === 'function') {
    dns.setDefaultResultOrder('ipv4first');
}

const poolConfig = process.env.DATABASE_URL ? {
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 10000,
    idleTimeoutMillis: 30000,
    max: 10,
    keepAlive: true,
} : {
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    connectionTimeoutMillis: 10000,
    idleTimeoutMillis: 30000,
};

const pool = new Pool(poolConfig);

// Log idle client errors without crashing the server (Neon closes idle connections on auto-suspend)
pool.on('error', (err) => {
    console.error('Unexpected error on idle PostgreSQL client:', err.message);
});

module.exports = pool;
