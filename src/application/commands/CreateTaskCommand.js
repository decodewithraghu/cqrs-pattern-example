/**
 * Create Task Command
 * 
 * This is a CQRS Command that represents the intention to create a new task.
 * Commands are immutable Data Transfer Objects (DTOs) that carry all the
 * information needed to perform a write operation.
 * 
 * In CQRS pattern:
 * - Commands represent user intentions to modify state
 * - They are handled by Command Handlers
 * - They should be validated before execution
 * - They can be logged, queued, or replayed
 * 
 * @class CreateTaskCommand
 * @module application/commands/CreateTaskCommand
 */

// src/application/commands/CreateTaskCommand.js

/**
 * Creates a new instance of CreateTaskCommand
 * 
 * @class
 * @param {string} title - The title of the task to create (required)
 * @param {string} description - Detailed description of the task (optional)
 * 
 * @example
 * const command = new CreateTaskCommand(
 *   'Learn CQRS',
 *   'Study Command Query Responsibility Segregation pattern'
 * );
 */
class CreateTaskCommand {
  constructor(title, description) {
    /**
     * Task Title
     * @type {string}
     * @public
     */
    this.title = title;
    
    /**
     * Task Description
     * @type {string}
     * @public
     */
    this.description = description;
  }
}

// Export the command class
module.exports = { CreateTaskCommand };