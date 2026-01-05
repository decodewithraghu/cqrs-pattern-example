/**
 * Get Task By ID Query
 * 
 * This CQRS Query retrieves a single task by its unique identifier.
 * It's optimized for fetching individual task details.
 * 
 * SOLID Principles Applied:
 * - Single Responsibility: Only handles fetching a single task by ID
 * - Dependency Inversion: Depends on ITaskRepository abstraction
 * - Open/Closed: Open for extension, closed for modification
 * 
 * Use Cases:
 * - Display task details page
 * - Verify task existence
 * - Retrieve task before update/delete
 * - API endpoint: GET /tasks/:id
 * 
 * Performance Notes:
 * - Uses indexed primary key for fast lookup
 * - Returns null if task not found (not an error)
 * - Consider caching frequently accessed tasks
 * 
 * @class GetTaskByIdQuery
 * @module application/queries/GetTaskByIdQuery
 */

// src/application/queries/GetTaskByIdQuery.js

/**
 * Query to fetch a single task by ID
 * 
 * Performs a fast primary key lookup to retrieve task details.
 * Returns null if the task doesn't exist (graceful handling).
 * 
 * @class
 */
class GetTaskByIdQuery {
  /**
   * Creates a new instance of GetTaskByIdQuery
   * 
   * @param {ITaskRepository} repository - Task repository implementation
   * @param {number} id - The unique identifier of the task to retrieve
   * 
   * @example
   * const repository = new PostgresTaskRepository();
   * const query = new GetTaskByIdQuery(repository, 1);
   * const task = await query.execute();
   * 
   * @example
   * // In a REST API
   * app.get('/tasks/:id', async (req, res) => {
   *   const query = new GetTaskByIdQuery(repository, parseInt(req.params.id));
   *   const task = await query.execute();
   *   if (!task) {
   *     return res.status(404).json({ error: 'Task not found' });
   *   }
   *   res.json(task);
   * });
   */
  constructor(repository, id) {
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
     * Task ID to retrieve
     * @type {number}
     * @public
     */
    this.id = id;
  }

  /**
   * Execute the Query
   * 
   * Performs a primary key lookup to find the task.
   * Returns the task object if found, null otherwise.
   * 
   * Execution Steps:
   * 1. Validate task ID
   * 2. Execute SELECT query with ID filter
   * 3. Return first result or null if not found
   * 
   * @async
   * @returns {Promise<Object|null>} Task object if found, null if not found
   * @throws {Error} If task ID is invalid
   * @throws {Error} If database query fails
   * 
   * @example
   * const query = new GetTaskByIdQuery(1);
   * const task = await query.execute();
   * if (task) {
   *   console.log(task.title);
   * } else {
   *   console.log('Task not found');
   * }
   */
  async execute() {
    /**
     * Input Validation
     * 
     * Validate that a valid positive integer ID was provided.
     * Invalid IDs should throw an error early.
     */
    if (!this.id || this.id <= 0) {
      throw new Error('Valid task ID is required');
    }

    /**
     * SQL Query: Select Task by ID
     * 
     * Uses parameterized query for SQL injection prevention.
     * Fetches all task fields for the given ID.
     * 
     * Fields returned:
     * - id: Task identifier
     * - title: Task title
     * - description: Task description
     * - status: Current task status
     * - created_at: Creation timestamp
     * - updated_at: Last modification timestamp
     */
    const query = `
      SELECT id, title, description, status, created_at, updated_at 
      FROM tasks 
      WHERE id = $1
    `;
    
    // Execute query with the task ID as parameter
    const task = await this.repository.findById(this.id);
    
    /**
     * Handle Not Found Case
     * 
     * If null is returned, the task doesn't exist.
     * Return null for graceful handling.
     */
    if (!task) {
      console.log(`[Query] Task not found: ID ${this.id}`);
      return null;
    }

    // Log successful query execution
    console.log(`[Query] Fetched task: ID ${this.id}`);
    
    /**
     * Return Task Object
     * 
     * Returns the task with all its fields as properties.
     */
    return task;
  }
}

// Export the query class
module.exports = { GetTaskByIdQuery };
