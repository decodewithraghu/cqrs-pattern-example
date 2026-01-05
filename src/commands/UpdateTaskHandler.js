/**
 * Update Task Handler
 * 
 * This CQRS Command Handler processes UpdateTaskCommand.
 * It handles dynamic updates to task fields and ensures data integrity.
 * 
 * SOLID Principles Applied:
 * - Single Responsibility: Only handles task update logic
 * - Dependency Inversion: Depends on ITaskRepository abstraction
 * - Open/Closed: Open for extension, closed for modification
 * 
 * Features:
 * - Partial updates (only specified fields)
 * - Automatic timestamp updates
 * - Validation of task existence
 * 
 * @class UpdateTaskHandler
 * @module commands/UpdateTaskHandler
 */

// src/commands/UpdateTaskHandler.js
const { UpdateTaskCommand } = require('./UpdateTaskCommand');

/**
 * Handler for UpdateTaskCommand
 * 
 * Processes the command to update an existing task.
 * Uses dependency injection for the repository.
 * 
 * @class
 */
class UpdateTaskHandler {
  /**
   * Create a new UpdateTaskHandler
   * 
   * @param {ITaskRepository} repository - Task repository implementation
   * @throws {Error} If repository is not provided
   */
  constructor(repository) {
    if (!repository) {
      throw new Error('Repository is required');
    }
    this.repository = repository;
  }
  /**
   * Handle Update Task Command
   * 
   * Executes the update command with these steps:
   * 1. Validate command type and inputs
   * 2. Build dynamic SQL query based on provided fields
   * 3. Execute update query
   * 4. Verify task was found and updated
   * 5. Return updated task
   * 
   * @async
   * @param {UpdateTaskCommand} command - The command to execute
   * @returns {Promise<Object>} The updated task object
   * @throws {Error} If command type is invalid
   * @throws {Error} If task ID is invalid
   * @throws {Error} If no updates are provided
   * @throws {Error} If task is not found
   * @throws {Error} If database operation fails
   * 
   * @example
   * const handler = new UpdateTaskHandler();
   * const command = new UpdateTaskCommand(1, { status: 'completed' });
   * const task = await handler.handle(command);
   * // Returns: { id: 1, title: '...', status: 'completed', updated_at: ... }
   */
  async handle(command) {
    // Validate command type
    if (!(command instanceof UpdateTaskCommand)) {
      throw new Error('Invalid command type');
    }

    // Extract command properties
    const { id, updates } = command;
    
    /**
     * Validation: Task ID
     * Ensure a valid positive integer ID is provided
     */
    if (!id || id <= 0) {
      throw new Error('Valid task ID is required');
    }

    /**
     * Validation: Updates Object
     * Ensure at least one field is being updated
     */
    if (!updates || Object.keys(updates).length === 0) {
      throw new Error('No updates provided');
    }

    /**
     * Delegate to Repository
     * 
     * The handler focuses on business logic and validation,
     * while the repository handles data access details.
     * This separation follows Single Responsibility Principle.
     */
    const updatedTask = await this.repository.update(id, updates);
    
    /**
     * Validate Task Exists
     * If no task was returned, the task ID doesn't exist
     */
    if (!updatedTask) {
      throw new Error(`Task with ID ${id} not found`);
    }
    
    // Log successful update for debugging/auditing
    console.log(`[Command] Task updated: ID ${updatedTask.id}`);
    
    // Return the updated task
    return updatedTask;
  }
}

// Export both handler and command for convenience
module.exports = { UpdateTaskHandler, UpdateTaskCommand };
