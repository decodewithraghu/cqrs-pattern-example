# CQRS Examples

This folder contains practical examples of implementing CQRS pattern in different scenarios.

## Available Examples

### 1. api-integration-example.js
Demonstrates how to integrate CQRS with Express.js REST API:
- RESTful endpoints using commands and queries
- Command and Query Bus pattern
- Error handling
- Request validation

**Key Concepts:**
- Separating API routes from business logic
- Using handlers for commands
- Using queries for reads
- Implementing a command/query bus for decoupling

## Running the Examples

### Prerequisites
```bash
# Install dependencies
npm install

# Configure database (see SETUP_GUIDE.md)
# Initialize database
npm run init-db
```

### Run API Example
```bash
# Install express (not included in main dependencies)
npm install express

# Run the API server
node examples/api-integration-example.js
```

Then test with curl:
```bash
# Create a task
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn CQRS","description":"Master the pattern"}'

# Get all tasks
curl http://localhost:3000/api/tasks

# Get filtered tasks
curl "http://localhost:3000/api/tasks?status=in-progress"

# Get task by ID
curl http://localhost:3000/api/tasks/1

# Update task
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"completed"}'

# Delete task
curl -X DELETE http://localhost:3000/api/tasks/1
```

## CQRS Best Practices

### Commands (Write Operations)
✅ **DO:**
- Validate input before execution
- Return meaningful results
- Use descriptive command names (CreateOrder, UpdateProfile)
- Make commands immutable
- Log command execution

❌ **DON'T:**
- Return query results from commands
- Mix read and write logic
- Skip validation
- Use generic command names

### Queries (Read Operations)
✅ **DO:**
- Optimize for specific read use cases
- Support filtering and pagination
- Cache when appropriate
- Use projections for complex views
- Make queries readonly

❌ **DON'T:**
- Modify data in queries
- Use complex joins in commands
- Return more data than needed
- Skip performance optimization

## Advanced Patterns

### Event Sourcing
Store all changes as events:
```javascript
class TaskCreatedEvent {
  constructor(taskId, title, description, timestamp) {
    this.taskId = taskId;
    this.title = title;
    this.description = description;
    this.timestamp = timestamp;
  }
}

// Store events instead of just current state
eventStore.append(new TaskCreatedEvent(id, title, description, Date.now()));
```

### CQRS + Event Sourcing
Combine both patterns for:
- Complete audit trail
- Temporal queries
- Replay capability
- Multiple read models

### Read Model Projections
Create optimized read models:
```javascript
// Separate read model for dashboards
class TaskDashboardQuery {
  async execute() {
    return {
      total: await this.countTotal(),
      completed: await this.countCompleted(),
      inProgress: await this.countInProgress(),
      overdue: await this.countOverdue()
    };
  }
}
```

## Further Reading

- Martin Fowler's CQRS: https://martinfowler.com/bliki/CQRS.html
- Event Sourcing Pattern
- Domain-Driven Design (DDD)
- Microservices Architecture
