// examples/api-integration-example.js
// Example: How to integrate CQRS pattern with Express.js REST API

/**
 * This example demonstrates how to use CQRS commands and queries
 * in a REST API context. This is a conceptual example showing the pattern.
 */

// ============================================
// 1. Setup (would be in your server.js)
// ============================================

const express = require('express'); // npm install express
const app = express();
app.use(express.json());

// Import CQRS components
const { CreateTaskHandler, CreateTaskCommand } = require('../src/commands/CreateTaskHandler');
const { UpdateTaskHandler, UpdateTaskCommand } = require('../src/commands/UpdateTaskHandler');
const { DeleteTaskHandler, DeleteTaskCommand } = require('../src/commands/DeleteTaskHandler');
const { GetTasksQuery } = require('../src/queries/GetTasksQuery');
const { GetTaskByIdQuery } = require('../src/queries/GetTaskByIdQuery');

// ============================================
// 2. API Routes using CQRS
// ============================================

// CREATE - POST /api/tasks
app.post('/api/tasks', async (req, res) => {
  try {
    const { title, description } = req.body;
    
    // Create command
    const command = new CreateTaskCommand(title, description);
    
    // Execute command via handler
    const handler = new CreateTaskHandler();
    const result = await handler.handle(command);
    
    // Return response
    res.status(201).json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// READ ALL - GET /api/tasks?status=in-progress&limit=10
app.get('/api/tasks', async (req, res) => {
  try {
    const { status, limit, offset } = req.query;
    
    // Create query with filters
    const query = new GetTasksQuery({
      status,
      limit: limit ? parseInt(limit) : undefined,
      offset: offset ? parseInt(offset) : undefined
    });
    
    // Execute query
    const results = await query.execute();
    
    res.json({
      success: true,
      data: results,
      count: results.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// READ ONE - GET /api/tasks/:id
app.get('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Create query
    const query = new GetTaskByIdQuery(parseInt(id));
    
    // Execute query
    const result = await query.execute();
    
    if (!result) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }
    
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// UPDATE - PUT /api/tasks/:id
app.put('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    // Create command
    const command = new UpdateTaskCommand(parseInt(id), updates);
    
    // Execute command via handler
    const handler = new UpdateTaskHandler();
    const result = await handler.handle(command);
    
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// DELETE - DELETE /api/tasks/:id
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Create command
    const command = new DeleteTaskCommand(parseInt(id));
    
    // Execute command via handler
    const handler = new DeleteTaskHandler();
    const result = await handler.handle(command);
    
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// ============================================
// 3. Advanced: Command/Query Bus Pattern
// ============================================

/**
 * For larger applications, you might use a command/query bus
 * to decouple the API layer from handlers
 */

class CommandBus {
  constructor() {
    this.handlers = new Map();
  }

  register(commandType, handler) {
    this.handlers.set(commandType, handler);
  }

  async execute(command) {
    const CommandType = command.constructor;
    const handler = this.handlers.get(CommandType);
    
    if (!handler) {
      throw new Error(`No handler registered for ${CommandType.name}`);
    }
    
    return await handler.handle(command);
  }
}

class QueryBus {
  async execute(query) {
    return await query.execute();
  }
}

// Usage with buses
const commandBus = new CommandBus();
const queryBus = new QueryBus();

// Register handlers
commandBus.register(CreateTaskCommand, new CreateTaskHandler());
commandBus.register(UpdateTaskCommand, new UpdateTaskHandler());
commandBus.register(DeleteTaskCommand, new DeleteTaskHandler());

// Simplified route with bus
app.post('/api/v2/tasks', async (req, res) => {
  try {
    const command = new CreateTaskCommand(req.body.title, req.body.description);
    const result = await commandBus.execute(command);
    
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

app.get('/api/v2/tasks', async (req, res) => {
  try {
    const query = new GetTasksQuery(req.query);
    const result = await queryBus.execute(query);
    
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ============================================
// 4. Start Server
// ============================================

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`\n🚀 CQRS API Server running on http://localhost:${PORT}`);
    console.log('\nAvailable endpoints:');
    console.log('  POST   /api/tasks       - Create task');
    console.log('  GET    /api/tasks       - Get all tasks');
    console.log('  GET    /api/tasks/:id   - Get task by ID');
    console.log('  PUT    /api/tasks/:id   - Update task');
    console.log('  DELETE /api/tasks/:id   - Delete task');
    console.log('\nWith Command/Query Bus:');
    console.log('  POST   /api/v2/tasks    - Create task (bus)');
    console.log('  GET    /api/v2/tasks    - Get all tasks (bus)\n');
  });
}

module.exports = { app, commandBus, queryBus };

// ============================================
// 5. Usage Examples (curl/httpie/postman)
// ============================================

/**
 * CREATE TASK:
 * curl -X POST http://localhost:3000/api/tasks \
 *   -H "Content-Type: application/json" \
 *   -d '{"title":"Learn CQRS","description":"Master the pattern"}'
 * 
 * GET ALL TASKS:
 * curl http://localhost:3000/api/tasks
 * 
 * GET TASKS WITH FILTER:
 * curl http://localhost:3000/api/tasks?status=in-progress&limit=5
 * 
 * GET TASK BY ID:
 * curl http://localhost:3000/api/tasks/1
 * 
 * UPDATE TASK:
 * curl -X PUT http://localhost:3000/api/tasks/1 \
 *   -H "Content-Type: application/json" \
 *   -d '{"status":"completed"}'
 * 
 * DELETE TASK:
 * curl -X DELETE http://localhost:3000/api/tasks/1
 */
