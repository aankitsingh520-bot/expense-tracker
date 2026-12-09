require('dotenv').config();
const { Pool } = require('pg');

// Connect to the Neon database using the string from .env
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

module.exports = pool;