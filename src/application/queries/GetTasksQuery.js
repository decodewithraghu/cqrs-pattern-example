/**
 * Get Tasks Query
 * 
 * This CQRS Query retrieves all tasks from the database with optional filtering
 * and pagination. Queries in CQRS are optimized for reading data and can be
 * structured differently from write operations.
 * 
 * SOLID Principles Applied:
 * - Single Responsibility: Only handles fetching multiple tasks
 * - Dependency Inversion: Depends on ITaskRepository abstraction
 * - Open/Closed: Open for extension, closed for modification
 * 
 * Features:
 * - Filter by task status
 * - Pagination with limit and offset
 * - Ordered by creation date (newest first)
 * - Read-only operation (no data modification)
 * 
 * In CQRS pattern:
 * - Queries only read data, never modify it
 * - Can be optimized independently from write operations
 * - Can use different data models (denormalized views)
 * - Can be cached for better performance
 * 
 * @class GetTasksQuery
 * @module application/queries/GetTasksQuery
 */

// src/application/queries/GetTasksQuery.js

/**
 * Query to fetch all tasks with optional filters
 * 
 * Supports filtering and pagination for efficient data retrieval.
 * All filtering happens at the repository level for performance.
 * 
 * @class
 */
class GetTasksQuery {
  /**
   * Creates a new instance of GetTasksQuery
   * 
   * @param {ITaskRepository} repository - Task repository implementation
   * @param {Object} filters - Optional filters to apply
   * @param {string} [filters.status] - Filter by task status (e.g., 'pending', 'in-progress', 'completed')
   * @param {number} [filters.limit] - Maximum number of tasks to return (pagination)
   * @param {number} [filters.offset] - Number of tasks to skip (pagination)
   * 
   * @example
   * // Get all tasks
   * const repository = new PostgresTaskRepository();
   * const query = new GetTasksQuery(repository);
   * 
   * @example
   * // Get only pending tasks
   * const query = new GetTasksQuery(repository, { status: 'pending' });
   * 
   * @example
   * // Get first 10 in-progress tasks
   * const query = new GetTasksQuery(repository, { 
   *   status: 'in-progress', 
   *   limit: 10, 
   *   offset: 0 
   * });
   * 
   * @example
   * // Pagination - get tasks 11-20
   * const query = new GetTasksQuery(repository, { limit: 10, offset: 10 });
   */
  constructor(repository, filters = {}) {
    if (!repository) {
      throw new Error('Repository is required');
    }
    
    /**
     * Task Repository
     * @type {ITaskRepository}
     * @private
     */
    this.repository = repository;
    
    /**
     * Query Filters
     * Object containing optional filter criteria
     * @type {Object}
     * @public
     */
    this.filters = filters; // { status?, limit?, offset? }
  }

  /**
   * Execute the Query
   * 
   * Builds and executes a dynamic SELECT query based on the provided filters.
   * Returns an array of task objects.
   * 
   * Query Building Steps:
   * 1. Start with base SELECT statement
   * 2. Add WHERE clause if status filter is provided
   * 3. Add ORDER BY clause (always sort by created_at DESC)
   * 4. Add LIMIT clause if provided
   * 5. Add OFFSET clause if provided
   * 
   * @async
   * @returns {Promise<Array<Object>>} Array of task objects
   * @throws {Error} If database query fails
   * 
   * @example
   * const query = new GetTasksQuery({ status: 'pending', limit: 5 });
   * const tasks = await query.execute();
   * // Returns: [{ id: 1, title: '...', status: 'pending', ... }, ...]
   */
  async execute() {
    /**
     * Build Dynamic SQL Query
     * 
     * Starts with the base SELECT statement.
     * Fields returned:
     * - id: Task identifier
     * - title: Task title
     * - description: Task description
     * - status: Current task status
     * - created_at: When task was created
     * - updated_at: When task was last modified
     */
    let query = `
      SELECT id, title, description, status, created_at, updated_at 
      FROM tasks
    `;
    
    // Array to hold parameterized query values
    const params = [];
    
    // Track parameter index for $1, $2, etc.
    let paramIndex = 1;

    /**
     * Apply Status Filter
     * 
     * If a status filter is provided, add a WHERE clause.
     * Uses parameterized query to prevent SQL injection.
     */
    if (this.filters.status) {
      query += ` WHERE status = $${paramIndex++}`;
      params.push(this.filters.status);
    }

    /**
     * Add Ordering
     * 
     * Always order by creation date, newest first.
     * This provides a consistent ordering for pagination.
     */
    query += ' ORDER BY created_at DESC';

    /**
     * Apply Pagination - Limit
     * 
     * LIMIT restricts the number of rows returned.
     * Useful for paginated displays (e.g., show 10 per page).
     */
    if (this.filters.limit) {
      query += ` LIMIT $${paramIndex++}`;
      params.push(this.filters.limit);
    }
    
    /**
     * Apply Pagination - Offset
     * 
     * OFFSET skips a number of rows before returning results.
     * Used with LIMIT for pagination (e.g., page 2 = offset 10, limit 10).
     */
    if (this.filters.offset) {
      query += ` OFFSET $${paramIndex++}`;
      params.push(this.filters.offset);
    }

    /**
     * Delegate to Repository
     * 
     * The query focuses on defining what data is needed,
     * while the repository handles how to fetch it.
     * This separation follows Single Responsibility Principle.
     */
    const tasks = await this.repository.findAll(this.filters);
    
    // Log query execution for debugging/monitoring
    console.log(`[Query] Fetched ${tasks.length} tasks`);
    
    /**
     * Return Results
     * 
     * Returns an array of task objects.
     * Each object contains all task fields.
     * Array may be empty if no tasks match the criteria.
     */
    return tasks;
  }
}

// Export the query class
module.exports = { GetTasksQuery };