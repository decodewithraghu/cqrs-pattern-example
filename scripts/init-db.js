/**
 * Database Initialization Script
 * 
 * This script initializes the PostgreSQL database for the CQRS demo application.
 * It creates the necessary tables and inserts sample data for testing.
 * 
 * Usage:
 *   npm run init-db
 * 
 * Prerequisites:
 * - PostgreSQL must be running
 * - .env file must be configured (or environment variables set)
 * 
 * What it does:
 * 1. Checks if the database exists, creates it if not
 * 2. Checks if data is already loaded
 * 3. If no data exists:
 *    - Creates the tasks table with proper schema
 *    - Inserts sample data for testing
 * 4. If data exists, skips initialization
 * 
 * @module scripts/init-db
 */

// scripts/init-db.js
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
  const envPath = path.join(__dirname, '..', '.env');
  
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
  
  console.log('✓ Environment configuration validated');
}

// Validate environment before proceeding
validateEnvironment();

/**
 * Database Configuration
 * 
 * Loads database credentials from environment variables (.env file).
 * All values are required - no defaults are provided.
 * 
 * Configuration:
 * - DB_USER: PostgreSQL username
 * - DB_HOST: Database server hostname
 * - DB_NAME: Target database name
 * - DB_PASSWORD: PostgreSQL password
 * - DB_PORT: PostgreSQL server port
 */
const dbConfig = {
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT),
};

/**
 * Check if Database Exists
 * 
 * Connects to the default 'postgres' database to check if the target database exists.
 * If not, creates it.
 * 
 * @async
 * @function ensureDatabaseExists
 * @returns {Promise<void>}
 * @throws {Error} If unable to connect or create database
 */
async function ensureDatabaseExists() {
  // Connect to default 'postgres' database to check/create target database
  const adminPool = new Pool({
    ...dbConfig,
    database: 'postgres' // Connect to default postgres database
  });
  
  try {
    console.log(`Checking if database '${dbConfig.database}' exists...`);
    
    // Check if database exists
    const result = await adminPool.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [dbConfig.database]
    );
    
    if (result.rows.length === 0) {
      console.log(`Database '${dbConfig.database}' does not exist. Creating...`);
      await adminPool.query(`CREATE DATABASE ${dbConfig.database}`);
      console.log(`✓ Database '${dbConfig.database}' created`);
    } else {
      console.log(`✓ Database '${dbConfig.database}' already exists`);
    }
  } catch (err) {
    console.error('❌ Error checking/creating database:', err.message);
    throw err;
  } finally {
    await adminPool.end();
  }
}

/**
 * Check if Data is Already Loaded
 * 
 * Checks if the tasks table exists and contains data.
 * 
 * @async
 * @function isDataLoaded
 * @param {Pool} pool - Database connection pool
 * @returns {Promise<boolean>} True if data exists, false otherwise
 */
async function isDataLoaded(pool) {
  try {
    const result = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'tasks'
      ) AS table_exists
    `);
    
    if (!result.rows[0].table_exists) {
      return false;
    }
    
    // Check if table has data
    const countResult = await pool.query('SELECT COUNT(*) FROM tasks');
    return parseInt(countResult.rows[0].count) > 0;
  } catch (err) {
    return false;
  }
}

/**
 * Initialize Database
 * 
 * Main function that sets up the database schema and sample data.
 * - Ensures database exists
 * - Creates tables if they don't exist
 * - Inserts sample data only if table is empty
 * 
 * @async
 * @function initDatabase
 * @returns {Promise<void>}
 * @throws {Error} If database operations fail
 */
async function initDatabase() {
  let pool;
  
  try {
    // Step 1: Ensure database exists
    await ensureDatabaseExists();
    
    // Step 2: Connect to target database
    pool = new Pool(dbConfig);
    console.log('\nInitializing database schema...');
    
    // Step 3: Check if data is already loaded
    const dataExists = await isDataLoaded(pool);
    
    if (dataExists) {
      console.log('✓ Database already initialized with data');
      console.log('\n✅ Database is ready!');
      return;
    }
    
    console.log('Setting up database schema...');
    
    /**
     * Step 4: Drop Existing Tables (if any)
     * 
     * Removes the tasks table if it exists to ensure a clean slate.
     * CASCADE ensures all dependent objects are also dropped.
     */
    await pool.query('DROP TABLE IF EXISTS tasks CASCADE');
    
    /**
     * Step 5: Create Tasks Table
     * 
     * Creates the main tasks table with the following columns:
     * - id: Auto-incrementing primary key
     * - title: Task title (required, max 255 chars)
     * - description: Detailed task description (optional, unlimited text)
     * - status: Current task status (default: 'pending')
     * - created_at: Timestamp when task was created (auto-set)
     * - updated_at: Timestamp when task was last updated (auto-set)
     */
    await pool.query(`
      CREATE TABLE tasks (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        status VARCHAR(50) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    console.log('✓ Tasks table created');
    
    /**
     * Step 6: Insert Sample Data
     * 
     * Inserts three sample tasks to demonstrate different states:
     * - A completed task (Setup PostgreSQL)
     * - An in-progress task (Learn CQRS)
     * - A pending task (Build API)
     */
    await pool.query(`
      INSERT INTO tasks (title, description, status) VALUES
      ('Setup PostgreSQL', 'Install and configure PostgreSQL database', 'completed'),
      ('Learn CQRS', 'Study Command Query Responsibility Segregation pattern', 'in-progress'),
      ('Build API', 'Create REST API using CQRS pattern', 'pending')
    `);
    
    console.log('✓ Sample data inserted');
    console.log('\n✅ Database initialization complete!');
    
  } catch (err) {
    // Log error and exit with error code if initialization fails
    console.error('❌ Database initialization failed:', err.message);
    process.exit(1);
  } finally {
    /**
     * Cleanup: Close Database Connection
     * 
     * Always close the connection pool to release resources,
     * even if an error occurred during initialization.
     */
    if (pool) {
      await pool.end();
    }
  }
}

// Execute the initialization function
initDatabase();
