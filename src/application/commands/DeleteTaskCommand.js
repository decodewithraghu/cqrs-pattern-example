/**
 * Delete Task Command
 * 
 * This CQRS Command represents the intention to delete an existing task.
 * Commands in CQRS are simple data carriers that express user intentions.
 * 
 * Delete operations are permanent and cannot be undone (in this implementation).
 * Consider implementing soft deletes if you need to recover deleted tasks.
 * 
 * @class DeleteTaskCommand
 * @module application/commands/DeleteTaskCommand
 */

// src/application/commands/DeleteTaskCommand.js

/**
 * Creates a new instance of DeleteTaskCommand
 * 
 * @class
 * @param {number} id - The ID of the task to delete (required)
 * 
 * @example
 * const command = new DeleteTaskCommand(1);
 * 
 * @example
 * // In a REST API context
 * app.delete('/tasks/:id', (req, res) => {
 *   const command = new DeleteTaskCommand(parseInt(req.params.id));
 *   // ... execute command
 * });
 */
class DeleteTaskCommand {
  constructor(id) {
    /**
     * Task ID to delete
     * @type {number}
     * @public
     */
    this.id = id;
  }
}

// Export the command class
module.exports = { DeleteTaskCommand };
