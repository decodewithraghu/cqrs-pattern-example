# Project Structure

This document explains the clean architecture folder structure used in this CQRS project.

## Folder Organization

```
src/
├── application/              # Application Layer (Use Cases)
│   ├── commands/            # Command DTOs (Data Transfer Objects)
│   │   ├── CreateTaskCommand.js
│   │   ├── UpdateTaskCommand.js
│   │   └── DeleteTaskCommand.js
│   ├── handlers/            # Command Handlers (Business Logic)
│   │   ├── CreateTaskHandler.js
│   │   ├── UpdateTaskHandler.js
│   │   └── DeleteTaskHandler.js
│   └── queries/             # Query Objects (Read Models)
│       ├── GetTasksQuery.js
│       └── GetTaskByIdQuery.js
├── domain/                  # Domain Layer (Business Rules)
│   └── repositories/        # Repository Interfaces
│       └── ITaskRepository.js
├── infrastructure/          # Infrastructure Layer (Technical Details)
│   ├── db.js               # Database connection
│   └── PostgresTaskRepository.js  # Repository implementation
├── index.js                # Application entry point
└── test-without-db.js      # Structural test

scripts/                     # Utility scripts
└── init-db.js              # Database initialization

examples/                    # Usage examples
├── api-integration-example.js
└── README.md
```

## Layer Responsibilities

### 1. Application Layer (`src/application/`)

Contains the application's use cases and orchestrates the domain logic.

#### Commands (`application/commands/`)
- **Purpose**: Data Transfer Objects for write operations
- **Characteristics**:
  - Immutable data carriers
  - Represent user intentions
  - No business logic
  - Pure data structures

**Files**:
- `CreateTaskCommand.js` - Command to create a new task
- `UpdateTaskCommand.js` - Command to update an existing task
- `DeleteTaskCommand.js` - Command to delete a task

#### Handlers (`application/handlers/`)
- **Purpose**: Execute commands and orchestrate business operations
- **Characteristics**:
  - Contain business logic and validation
  - Use dependency injection for repositories
  - Follow Single Responsibility Principle
  - Delegate data access to repositories

**Files**:
- `CreateTaskHandler.js` - Handles task creation logic
- `UpdateTaskHandler.js` - Handles task update logic
- `DeleteTaskHandler.js` - Handles task deletion logic

#### Queries (`application/queries/`)
- **Purpose**: Read-only operations to fetch data
- **Characteristics**:
  - No side effects
  - Optimized for reading
  - Use dependency injection for repositories
  - Return data without modifying it

**Files**:
- `GetTasksQuery.js` - Fetches multiple tasks with filtering
- `GetTaskByIdQuery.js` - Fetches a single task by ID

### 2. Domain Layer (`src/domain/`)

Contains the core business rules and domain abstractions.

#### Repositories (`domain/repositories/`)
- **Purpose**: Abstractions for data access
- **Characteristics**:
  - Defines interfaces/contracts
  - No implementation details
  - Follows Dependency Inversion Principle
  - Technology-agnostic

**Files**:
- `ITaskRepository.js` - Repository interface defining task data operations

### 3. Infrastructure Layer (`src/infrastructure/`)

Contains technical implementations and external concerns.

#### Database (`infrastructure/`)
- **Purpose**: Concrete implementations of domain abstractions
- **Characteristics**:
  - Implements repository interfaces
  - Contains database-specific code
  - Handles connection management
  - Technology-specific details

**Files**:
- `db.js` - PostgreSQL connection pool configuration
- `PostgresTaskRepository.js` - PostgreSQL implementation of ITaskRepository

## Benefits of This Structure

### 1. Separation of Concerns
- Commands are separate from handlers
- Business logic is separate from data access
- Interfaces are separate from implementations

### 2. Dependency Direction
```
Application Layer
       ↓ (depends on)
Domain Layer (interfaces)
       ↑ (implements)
Infrastructure Layer
```

### 3. Testability
```javascript
// Easy to test handlers with mock repositories
const mockRepo = new MockTaskRepository();
const handler = new CreateTaskHandler(mockRepo);
await handler.handle(command);
```

### 4. Flexibility
```javascript
// Easy to swap implementations
const repository = config.database === 'postgres'
  ? new PostgresTaskRepository()
  : new MongoTaskRepository();
```

### 5. Maintainability
- Clear boundaries between layers
- Each file has a single, well-defined purpose
- Easy to locate and modify specific functionality

## Import Path Patterns

### Within Application Layer
```javascript
// Handlers import commands
const { CreateTaskCommand } = require('../commands/CreateTaskCommand');
```

### From Infrastructure
```javascript
// Infrastructure imports domain interfaces
const { ITaskRepository } = require('../domain/repositories/ITaskRepository');
```

### In Entry Point
```javascript
// index.js imports from all layers
const { PostgresTaskRepository } = require('./infrastructure/PostgresTaskRepository');
const { CreateTaskHandler } = require('./application/handlers/CreateTaskHandler');
const { CreateTaskCommand } = require('./application/commands/CreateTaskCommand');
```

## Clean Architecture Principles Applied

### 1. **Dependency Rule**
Dependencies point inward: Infrastructure → Domain ← Application

### 2. **Independent of Frameworks**
Business logic doesn't depend on database frameworks

### 3. **Testable**
Business rules can be tested without external dependencies

### 4. **Independent of UI**
Application logic doesn't depend on delivery mechanism

### 5. **Independent of Database**
Can swap PostgreSQL for MongoDB without changing business logic

## Adding New Features

### Adding a New Command
1. Create command DTO in `application/commands/`
2. Create handler in `application/handlers/`
3. Add necessary methods to repository interface if needed
4. Implement in `PostgresTaskRepository` if needed

### Adding a New Query
1. Create query class in `application/queries/`
2. Inject repository into constructor
3. Implement execute method
4. Use existing repository methods or add new ones

### Switching Databases
1. Implement new repository class in `infrastructure/`
2. Ensure it implements `ITaskRepository`
3. Update dependency injection in `index.js`
4. No changes needed in handlers or queries!

## Comparison: Before vs After

### Before
```
src/
├── commands/
│   ├── CreateTaskCommand.js
│   ├── CreateTaskHandler.js    ← Mixed concerns
│   ├── UpdateTaskCommand.js
│   └── UpdateTaskHandler.js    ← Mixed concerns
├── queries/
│   └── GetTasksQuery.js        ← Coupled to db
└── infrastructure/
    ├── db.js
    └── ITaskRepository.js      ← Misplaced
```

### After
```
src/
├── application/
│   ├── commands/               ← Pure DTOs
│   ├── handlers/               ← Business logic
│   └── queries/                ← Read operations
├── domain/
│   └── repositories/           ← Interfaces
└── infrastructure/
    └── PostgresTaskRepository.js  ← Implementation
```

## Conclusion

This folder structure follows Clean Architecture and SOLID principles, providing:
- **Clear separation** between layers
- **Easy testing** with dependency injection
- **Flexibility** to change implementations
- **Maintainability** through well-organized code
- **Scalability** for growing applications
