/**
 * CQRS Pattern Demonstration
 * 
 * This is the main entry point that demonstrates all aspects of the CQRS pattern.
 * It shows how to use Commands (write operations) and Queries (read operations)
 * to maintain clear separation of concerns.
 * 
 * Demonstration Flow:
 * 1. Create a new task (Command)
 * 2. Read all tasks (Query)
 * 3. Read single task by ID (Query)
 * 4. Update task (Command)
 * 5. Read filtered tasks (Query)
 * 6. Delete task (Command)
 * 7. Verify deletion (Query)
 * 
 * Key CQRS Concepts Demonstrated:
 * - Commands for all write operations
 * - Queries for all read operations
 * - Handler pattern for command execution
 * - Direct query execution for reads
 * - Clear separation between reads and writes
 * 
 * @module src/index
 */

// src/index.js

// Import Repository
const { PostgresTaskRepository } = require('./infrastructure/PostgresTaskRepository');

// Import Command Handlers and Commands for Write Operations
const { CreateTaskHandler } = require('./application/handlers/CreateTaskHandler');
const { CreateTaskCommand } = require('./application/commands/CreateTaskCommand');
const { UpdateTaskHandler } = require('./application/handlers/UpdateTaskHandler');
const { UpdateTaskCommand } = require('./application/commands/UpdateTaskCommand');
const { DeleteTaskHandler } = require('./application/handlers/DeleteTaskHandler');
const { DeleteTaskCommand } = require('./application/commands/DeleteTaskCommand');

// Import Queries for Read Operations
const { GetTasksQuery } = require('./application/queries/GetTasksQuery');
const { GetTaskByIdQuery } = require('./application/queries/GetTaskByIdQuery');

/**
 * Run CQRS Demonstration
 * 
 * Executes a complete demonstration of the CQRS pattern by performing
 * various commands and queries on the tasks database.
 * 
 * This function demonstrates:
 * - Creating entities with commands
 * - Reading entities with queries
 * - Updating entities with commands
 * - Deleting entities with commands
 * - Filtering and pagination in queries
 * 
 * @async
 * @function runExample
 * @returns {Promise<void>}
 * @throws {Error} If any database operation fails
 * 
 * @example
 * // Run the demo
 * await runExample();
 * 
 * @example
 * // Import and run from another module
 * const { runExample } = require('./src/index');
 * await runExample();
 */
async function runExample() {
  try {
    console.log('\n=== CQRS Pattern Demo ===\n');

    /**
     * Dependency Injection Setup
     * 
     * Create a single repository instance and inject it into
     * all handlers and queries. This follows the Dependency
     * Inversion Principle - components depend on abstractions
     * (ITaskRepository) rather than concrete implementations.
     * 
     * Benefits:
     * - Easy to swap implementations (e.g., use MongoDB instead)
     * - Easy to test (can inject mock repositories)
     * - Clear dependencies
     * - Follows SOLID principles
     */
    const repository = new PostgresTaskRepository();

    /**
     * Step 1: CREATE COMMAND
     * 
     * Demonstrates creating a new task using the Command pattern.
     * - Create a CreateTaskCommand with task details
     * - Inject repository into CreateTaskHandler
     * - Handler validates, executes, and returns result
     */
    console.log('1️⃣  Creating a new task...');
    const createHandler = new CreateTaskHandler(repository);
    const createCommand = new CreateTaskCommand(
      "Learn CQRS", 
      "Understand the separation of Read and Write models"
    );
    const newTask = await createHandler.handle(createCommand);
    console.log('   Created:', newTask);

    /**
     * Step 2: READ QUERY (All Tasks)
     * 
     * Demonstrates reading all tasks using a Query.
     * - Create GetTasksQuery with repository and filters
     * - Execute query to fetch all tasks
     * - Query returns array of all tasks
     */
    console.log('\n2️⃣  Fetching all tasks...');
    const allTasksQuery = new GetTasksQuery(repository);
    const allTasks = await allTasksQuery.execute();
    console.log(`   Found ${allTasks.length} tasks`);

    /**
     * Step 3: READ QUERY (Single Task by ID)
     * 
     * Demonstrates reading a specific task by its ID.
     * - Create GetTaskByIdQuery with repository and the task ID
     * - Execute query to fetch the task
     * - Query returns single task object or null
     */
    console.log('\n3️⃣  Fetching task by ID...');
    const getByIdQuery = new GetTaskByIdQuery(repository, newTask.id);
    const task = await getByIdQuery.execute();
    console.log('   Task:', task);

    /**
     * Step 4: UPDATE COMMAND
     * 
     * Demonstrates updating an existing task using the Command pattern.
     * - Create UpdateTaskCommand with task ID and updates
     * - Inject repository into UpdateTaskHandler
     * - Handler validates, executes update, and returns updated task
     */
    console.log('\n4️⃣  Updating task status...');
    const updateHandler = new UpdateTaskHandler(repository);
    const updateCommand = new UpdateTaskCommand(newTask.id, {
      status: 'in-progress',
      description: 'Understanding CQRS pattern with practical examples'
    });
    const updatedTask = await updateHandler.handle(updateCommand);
    console.log('   Updated:', updatedTask);

    /**
     * Step 5: READ QUERY (Filtered with Pagination)
     * 
     * Demonstrates reading tasks with filtering and pagination.
     * - Create GetTasksQuery with repository and filters (status, limit)
     * - Execute query to fetch filtered tasks
     * - Shows how queries can be optimized for specific needs
     */
    console.log('\n5️⃣  Fetching in-progress tasks...');
    const filteredQuery = new GetTasksQuery(repository, { status: 'in-progress', limit: 5 });
    const inProgressTasks = await filteredQuery.execute();
    console.log(`   Found ${inProgressTasks.length} in-progress tasks`);

    /**
     * Step 6: DELETE COMMAND
     * 
     * Demonstrates deleting a task using the Command pattern.
     * - Create DeleteTaskCommand with task ID
     * - Inject repository into DeleteTaskHandler
     * - Handler validates, executes deletion, returns confirmation
     */
    console.log('\n6️⃣  Deleting task...');
    const deleteHandler = new DeleteTaskHandler(repository);
    const deleteCommand = new DeleteTaskCommand(newTask.id);
    const deleteResult = await deleteHandler.handle(deleteCommand);
    console.log('   Deleted:', deleteResult);

    /**
     * Step 7: VERIFY DELETION
     * 
     * Demonstrates verifying that the task was deleted.
     * - Create GetTaskByIdQuery with repository and deleted task ID
     * - Execute query to check if task still exists
     * - Query returns null for non-existent tasks
     */
    console.log('\n7️⃣  Verifying deletion...');
    const verifyQuery = new GetTaskByIdQuery(repository, newTask.id);
    const deletedTask = await verifyQuery.execute();
    console.log('   Task exists:', deletedTask !== null);

    console.log('\n✅ CQRS Demo Complete!\n');

  } catch (err) {
    /**
     * Error Handling
     * 
     * Catches any errors during demonstration and logs them.
     * Exits with error code 1 to indicate failure.
     */
    console.error("\n❌ Error running CQRS example:", err.message);
    process.exit(1);
  }
}

/**
 * Module Entry Point
 * 
 * Only runs the demo if this file is executed directly (not imported).
 * This allows the module to be imported for testing without auto-execution.
 */
if (require.main === module) {
  runExample().then(() => {
    // Exit successfully after demo completes
    process.exit(0);
  });
}

// Export for use in other modules or tests
module.exports = { runExample };