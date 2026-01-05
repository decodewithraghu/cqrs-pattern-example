/**
 * Create Task Handler
 * 
 * This is a CQRS Command Handler that processes CreateTaskCommand.
 * Handlers contain the business logic for executing commands and
 * are responsible for validation, execution, and error handling.
 * 
 * SOLID Principles Applied:
 * - Single Responsibility: Only handles task creation logic
 * - Dependency Inversion: Depends on ITaskRepository abstraction, not concrete implementation
 * - Open/Closed: Open for extension (new validations), closed for modification
 * 
 * Responsibilities:
 * - Validate command data
 * - Execute business logic
 * - Delegate persistence to repository
 * - Return results
 * - Log command execution
 * 
 * @class CreateTaskHandler
 * @module application/handlers/CreateTaskHandler
 */

// src/application/handlers/CreateTaskHandler.js
const { CreateTaskCommand } = require('../commands/CreateTaskCommand');

/**
 * Handler for CreateTaskCommand
 * 
 * Processes the command to create a new task.
 * Uses dependency injection for the repository (Dependency Inversion Principle).
 * 
 * @class
 */
class CreateTaskHandler {
  /**
   * Create a new CreateTaskHandler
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
   * Handle Create Task Command
   * 
   * This method executes the create task command with the following steps:
   * 1. Validate command type
   * 2. Validate required fields
   * 3. Delegate to repository for persistence
   * 4. Return created task with ID
   * 
   * @async
   * @param {CreateTaskCommand} command - The command to execute
   * @returns {Promise<Object>} The newly created task object with all fields
   * @throws {Error} If command type is invalid
   * @throws {Error} If title is missing or empty
   * @throws {Error} If database operation fails
   * 
   * @example
   * const repository = new PostgresTaskRepository();
   * const handler = new CreateTaskHandler(repository);
   * const command = new CreateTaskCommand('Learn CQRS', 'Study the pattern');
   * const task = await handler.handle(command);
   * // Returns: { id: 1, title: 'Learn CQRS', description: '...', status: 'pending', ... }
   */
  async handle(command) {
    // Validate command type to ensure type safety
    if (!(command instanceof CreateTaskCommand)) {
      throw new Error('Invalid command type');
    }

    // Extract properties from command
    const { title, description } = command;
    
    /**
     * Input Validation
     * 
     * Ensure the title is provided and not just whitespace.
     * Title is required for task creation.
     */
    if (!title || title.trim().length === 0) {
      throw new Error('Task title is required');
    }

    /**
     * Delegate to Repository
     * 
     * The handler focuses on business logic and validation,
     * while the repository handles data access details.
     * This separation follows Single Responsibility Principle.
     */
    const task = await this.repository.create({ title, description });
    
    // Log successful command execution for debugging/auditing
    console.log(`[Command] Task created with ID: ${task.id}`);
    
    // Return the complete task object
    return task;
  }
}

// Export handler only
module.exports = { CreateTaskHandler };