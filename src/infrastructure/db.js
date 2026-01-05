/**
 * Database Connection Module
 * 
 * This module manages the PostgreSQL database connection using a connection pool.
 * The pool allows efficient reuse of database connections across multiple queries.
 * 
 * Features:
 * - Connection pooling for better performance
 * - Environment-based configuration (no defaults)
 * - Error handling for failed queries
 * - Graceful error handling for idle connections
 * 
 * @module infrastructure/db
 */

// src/infrastructure/db.js
const fs = require('fs');
const path = require('path');
require('dotenv').config();
const { Pool } = require('pg');

/**
 * Validate Environment Configuration
 * 
 * Checks if .env file exists and all required environment variables are set.
 * If any required variable is missing, gracefully shuts down the process.
 * 
 * @function validateEnvironment
 * @returns {void}
 */
function validateEnvironment() {
  const envPath = path.join(__dirname, '..', '..', '.env');
  
  // Check if .env file exists
  if (!fs.existsSync(envPath)) {
    console.error('❌ Error: .env file not found');
    console.error('Please create a .env file based on .env.example');
    console.error('Location:', envPath);
    process.exit(1);
  }
  
  // Required environment variables
  const requiredVars = ['DB_USER', 'DB_HOST', 'DB_NAME', 'DB_PASSWORD', 'DB_PORT'];
  const missingVars = requiredVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    console.error('❌ Error: Missing required environment variables:');
    missingVars.forEach(varName => console.error(`  - ${varName}`));
    console.error('\nPlease ensure all required variables are set in your .env file');
    process.exit(1);
  }
}

// Validate environment before creating pool
validateEnvironment();

/**
 * PostgreSQL Connection Pool
 * 
 * Configuration is loaded from environment variables (no defaults).
 * Pool automatically manages connection lifecycle and reuses connections.
 * 
 * Environment Variables (all required):
 * - DB_USER: PostgreSQL username
 * - DB_HOST: Database host
 * - DB_NAME: Database name
 * - DB_PASSWORD: Database password
 * - DB_PORT: Database port
 */
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT),
});

/**
 * Error Handler for Idle Client Connections
 * 
 * This handles unexpected errors on idle connections in the pool.
 * If an error occurs, the application exits to prevent using bad connections.
 * 
 * @param {Error} err - The error that occurred
 */
pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

/**
 * Database Module Exports
 * 
 * Provides a query function and direct pool access.
 */
module.exports = {
  /**
   * Execute a SQL Query
   * 
   * Executes a parameterized SQL query and returns the result.
   * Uses prepared statements ($1, $2, etc.) for SQL injection prevention.
   * 
   * @param {string} text - The SQL query text with parameter placeholders
   * @param {Array} params - Array of parameter values to substitute
   * @returns {Promise<Object>} Query result with rows, rowCount, etc.
   * @throws {Error} If the query fails
   * 
   * @example
   * // Simple select
   * const result = await db.query('SELECT * FROM tasks');
   * 
   * @example
   * // Parameterized query
   * const result = await db.query('SELECT * FROM tasks WHERE id = $1', [taskId]);
   */
  query: async (text, params) => {
    try {
      return await pool.query(text, params);
    } catch (err) {
      console.error('Database query error:', err);
      throw err;
    }
  },
  
  /**
   * Direct Pool Access
   * 
   * Exposes the pool for advanced use cases like transactions.
   * Most operations should use the query() function instead.
   */
  pool,
};