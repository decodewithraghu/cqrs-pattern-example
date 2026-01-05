/**
 * Delete Task Handler
 * 
 * This CQRS Command Handler processes DeleteTaskCommand.
 * It permanently removes a task from the database.
 * 
 * SOLID Principles Applied:
 * - Single Responsibility: Only handles task deletion logic
 * - Dependency Inversion: Depends on ITaskRepository abstraction
 * - Open/Closed: Open for extension, closed for modification
 * 
 * Important Notes:
 * - This is a hard delete (permanent removal)
 * - Consider soft deletes for production (add 'deleted_at' field)
 * - Ensure proper authorization before allowing deletes
 * - May want to emit events for audit trail
 * 
 * @class DeleteTaskHandler
 * @module commands/DeleteTaskHandler
 */

// src/commands/DeleteTaskHandler.js
const { DeleteTaskCommand } = require('./DeleteTaskCommand');

/**
 * Handler for DeleteTaskCommand
 * 
 * Processes the command to delete a task.
 * Uses dependency injection for the repository.
 * 
 * @class
 */
class DeleteTaskHandler {
  /**
   * Create a new DeleteTaskHandler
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
   * Handle Delete Task Command
   * 
   * Executes the delete command with these steps:
   * 1. Validate command type
   * 2. Validate task ID
   * 3. Execute DELETE query
   * 4. Verify task was found and deleted
   * 5. Return confirmation
   * 
   * @async
   * @param {DeleteTaskCommand} command - The command to execute
   * @returns {Promise<Object>} Confirmation object with id and deleted flag
   * @throws {Error} If command type is invalid
   * @throws {Error} If task ID is invalid
   * @throws {Error} If task is not found
   * @throws {Error} If database operation fails
   * 
   * @example
   * const handler = new DeleteTaskHandler();
   * const command = new DeleteTaskCommand(1);
   * const result = await handler.handle(command);
   * // Returns: { id: 1, deleted: true }
   */
  async handle(command) {
    // Validate command type
    if (!(command instanceof DeleteTaskCommand)) {
      throw new Error('Invalid command type');
    }

    // Extract task ID from command
    const { id } = command;
    
    /**
     * Validation: Task ID
     * Ensure a valid positive integer ID is provided
     */
    if (!id || id <= 0) {
      throw new Error('Valid task ID is required');
    }

    /**
     * Delegate to Repository
     * 
     * The handler focuses on business logic and validation,
     * while the repository handles data access details.
     * This separation follows Single Responsibility Principle.
     */
    const deleted = await this.repository.delete(id);
    
    /**
     * Validate Task Existed
     * If false was returned, the task didn't exist
     */
    if (!deleted) {
      throw new Error(`Task with ID ${id} not found`);
    }

    // Log successful deletion for debugging/auditing
    console.log(`[Command] Task deleted: ID ${id}`);
    
    /**
     * Return Confirmation
     * Return an object confirming the deletion with the task ID
     */
    return { id, deleted: true };
  }
}

// Export both handler and command for convenience
module.exports = { DeleteTaskHandler, DeleteTaskCommand };
