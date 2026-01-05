/**
 * PostgreSQL Task Repository Implementation
 * 
 * Concrete implementation of ITaskRepository for PostgreSQL.
 * This follows the Dependency Inversion Principle by implementing
 * an abstract interface, and Single Responsibility Principle by
 * handling only data access concerns.
 * 
 * @class PostgresTaskRepository
 * @implements {ITaskRepository}
 * @module infrastructure/PostgresTaskRepository
 */

const { ITaskRepository } = require('../domain/repositories/ITaskRepository');
const db = require('./db');

/**
 * PostgreSQL implementation of Task Repository
 * 
 * @class
 * @extends ITaskRepository
 */
class PostgresTaskRepository extends ITaskRepository {
  /**
   * Create a new task in PostgreSQL
   * 
   * @param {Object} taskData - Task data
   * @param {string} taskData.title - Task title
   * @param {string} [taskData.description] - Task description
   * @returns {Promise<Object>} The created task with ID
   * @throws {Error} If database operation fails
   */
  async create(taskData) {
    const { title, description } = taskData;
    
    const query = `
      INSERT INTO tasks (title, description, status) 
      VALUES ($1, $2, 'pending') 
      RETURNING id, title, description, status, created_at, updated_at
    `;
    
    const result = await db.query(query, [title, description]);
    return result.rows[0];
  }

  /**
   * Find a task by ID
   * 
   * @param {number} id - Task ID
   * @returns {Promise<Object|null>} The task or null if not found
   * @throws {Error} If database operation fails
   */
  async findById(id) {
    const query = 'SELECT * FROM tasks WHERE id = $1';
    const result = await db.query(query, [id]);
    return result.rows[0] || null;
  }

  /**
   * Find all tasks with optional filters
   * 
   * @param {Object} [filters={}] - Filter options
   * @param {string} [filters.status] - Filter by status
   * @param {number} [filters.limit] - Limit results
   * @param {number} [filters.offset] - Offset for pagination
   * @returns {Promise<Array<Object>>} Array of tasks
   * @throws {Error} If database operation fails
   */
  async findAll(filters = {}) {
    let query = 'SELECT * FROM tasks';
    const params = [];
    const conditions = [];

    // Add status filter if provided
    if (filters.status) {
      conditions.push(`status = $${params.length + 1}`);
      params.push(filters.status);
    }

    // Add WHERE clause if there are conditions
    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    // Add ordering
    query += ' ORDER BY created_at DESC';

    // Add LIMIT if provided
    if (filters.limit) {
      query += ` LIMIT $${params.length + 1}`;
      params.push(filters.limit);
    }

    // Add OFFSET if provided
    if (filters.offset) {
      query += ` OFFSET $${params.length + 1}`;
      params.push(filters.offset);
    }

    const result = await db.query(query, params);
    return result.rows;
  }

  /**
   * Update a task by ID
   * 
   * @param {number} id - Task ID
   * @param {Object} updates - Fields to update
   * @param {string} [updates.title] - New title
   * @param {string} [updates.description] - New description
   * @param {string} [updates.status] - New status
   * @returns {Promise<Object|null>} The updated task or null if not found
   * @throws {Error} If database operation fails
   */
  async update(id, updates) {
    const fields = [];
    const values = [];
    let paramIndex = 1;

    // Build SET clause dynamically
    if (updates.title !== undefined) {
      fields.push(`title = $${paramIndex++}`);
      values.push(updates.title);
    }

    if (updates.description !== undefined) {
      fields.push(`description = $${paramIndex++}`);
      values.push(updates.description);
    }

    if (updates.status !== undefined) {
      fields.push(`status = $${paramIndex++}`);
      values.push(updates.status);
    }

    if (fields.length === 0) {
      throw new Error('No fields to update');
    }

    // Add updated_at timestamp
    fields.push(`updated_at = CURRENT_TIMESTAMP`);

    // Add ID parameter
    values.push(id);

    const query = `
      UPDATE tasks 
      SET ${fields.join(', ')} 
      WHERE id = $${paramIndex}
      RETURNING *
    `;

    const result = await db.query(query, values);
    return result.rows[0] || null;
  }

  /**
   * Delete a task by ID
   * 
   * @param {number} id - Task ID
   * @returns {Promise<boolean>} True if deleted, false if not found
   * @throws {Error} If database operation fails
   */
  async delete(id) {
    const query = 'DELETE FROM tasks WHERE id = $1 RETURNING id';
    const result = await db.query(query, [id]);
    return result.rows.length > 0;
  }
}

module.exports = { PostgresTaskRepository };
