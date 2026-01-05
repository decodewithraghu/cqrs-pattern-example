/**
 * Update Task Command
 * 
 * This CQRS Command represents the intention to update an existing task.
 * It carries the task ID and a set of fields to update.
 * 
 * The updates object can contain:
 * - title: New task title
 * - description: New task description
 * - status: New task status (pending, in-progress, completed)
 * 
 * @class UpdateTaskCommand
 * @module application/commands/UpdateTaskCommand
 */

// src/application/commands/UpdateTaskCommand.js

/**
 * Creates a new instance of UpdateTaskCommand
 * 
 * @class
 * @param {number} id - The ID of the task to update (required)
 * @param {Object} updates - Object containing fields to update
 * @param {string} [updates.title] - New task title (optional)
 * @param {string} [updates.description] - New task description (optional)
 * @param {string} [updates.status] - New task status (optional)
 * 
 * @example
 * // Update only status
 * const command = new UpdateTaskCommand(1, { status: 'completed' });
 * 
 * @example
 * // Update multiple fields
 * const command = new UpdateTaskCommand(1, {
 *   title: 'Updated Title',
 *   description: 'Updated Description',
 *   status: 'in-progress'
 * });
 */
class UpdateTaskCommand {
  constructor(id, updates) {
    /**
     * Task ID to update
     * @type {number}
     * @public
     */
    this.id = id;
    
    /**
     * Fields to update
     * Contains one or more of: title, description, status
     * @type {Object}
     * @public
     */
    this.updates = updates; // { title?, description?, status? }
  }
}

// Export the command class
module.exports = { UpdateTaskCommand };
