/**
 * Task Repository Interface
 * 
 * This interface defines the contract for task data access.
 * By depending on this abstraction rather than concrete implementations,
 * we follow the Dependency Inversion Principle (DIP).
 * 
 * Benefits:
 * - Allows multiple implementations (PostgreSQL, MongoDB, In-Memory, etc.)
 * - Makes testing easier (can use mock repositories)
 * - Decouples business logic from data access details
 * - Follows Interface Segregation Principle (ISP)
 * 
 * @interface ITaskRepository
 * @module domain/repositories/ITaskRepository
 */

/**
 * Abstract Task Repository
 * 
 * This is an abstract base class that defines the interface for task repositories.
 * In JavaScript, this serves as documentation and can be used for runtime checks.
 * 
 * @abstract
 * @class
 */
class ITaskRepository {
  /**
   * Create a new task
   * 
   * @abstract
   * @param {Object} taskData - Task data
   * @param {string} taskData.title - Task title
   * @param {string} [taskData.description] - Task description
   * @returns {Promise<Object>} The created task with ID
   * @throws {Error} Must be implemented by subclass
   */
  async create(taskData) {
    throw new Error('Method create() must be implemented');
  }

  /**
   * Find a task by ID
   * 
   * @abstract
   * @param {number} id - Task ID
   * @returns {Promise<Object|null>} The task or null if not found
   * @throws {Error} Must be implemented by subclass
   */
  async findById(id) {
    throw new Error('Method findById() must be implemented');
  }

  /**
   * Find all tasks with optional filters
   * 
   * @abstract
   * @param {Object} [filters] - Filter options
   * @param {string} [filters.status] - Filter by status
   * @param {number} [filters.limit] - Limit results
   * @param {number} [filters.offset] - Offset for pagination
   * @returns {Promise<Array<Object>>} Array of tasks
   * @throws {Error} Must be implemented by subclass
   */
  async findAll(filters) {
    throw new Error('Method findAll() must be implemented');
  }

  /**
   * Update a task by ID
   * 
   * @abstract
   * @param {number} id - Task ID
   * @param {Object} updates - Fields to update
   * @returns {Promise<Object|null>} The updated task or null if not found
   * @throws {Error} Must be implemented by subclass
   */
  async update(id, updates) {
    throw new Error('Method update() must be implemented');
  }

  /**
   * Delete a task by ID
   * 
   * @abstract
   * @param {number} id - Task ID
   * @returns {Promise<boolean>} True if deleted, false if not found
   * @throws {Error} Must be implemented by subclass
   */
  async delete(id) {
    throw new Error('Method delete() must be implemented');
  }
}

module.exports = { ITaskRepository };
