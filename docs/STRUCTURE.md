# CQRS Project - Complete Structure

## 📁 Project Overview

```
CQRS/
├── 📄 package.json              # Dependencies & scripts
├── 📄 README.md                 # Main documentation
├── 📄 SETUP_GUIDE.md           # Detailed setup instructions
├── 📄 .env.example             # Environment config template
├── 📄 .gitignore               # Git ignore rules
│
├── 📁 src/                      # Source code
│   ├── 📄 index.js             # Main entry point & demo
│   ├── 📄 test-without-db.js   # Test structure without DB
│   │
│   ├── 📁 commands/            # Write operations (CQRS Commands)
│   │   ├── CreateTaskCommand.js
│   │   ├── CreateTaskHandler.js
│   │   ├── UpdateTaskCommand.js
│   │   ├── UpdateTaskHandler.js
│   │   ├── DeleteTaskCommand.js
│   │   └── DeleteTaskHandler.js
│   │
│   ├── 📁 queries/             # Read operations (CQRS Queries)
│   │   ├── GetTasksQuery.js
│   │   └── GetTaskByIdQuery.js
│   │
│   └── 📁 infrastructure/      # Database & external services
│       └── db.js
│
├── 📁 scripts/                 # Utility scripts
│   └── init-db.js             # Database initialization
│
├── 📁 examples/                # Usage examples
│   ├── README.md
│   └── api-integration-example.js
│
└── 📁 node_modules/           # Dependencies (auto-generated)
```

## 🎯 CQRS Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Application Layer                    │
│                      (src/index.js)                      │
└───────────────────┬─────────────────────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
┌───────────────┐       ┌───────────────┐
│   COMMANDS    │       │    QUERIES     │
│   (Write)     │       │    (Read)      │
├───────────────┤       ├───────────────┤
│ • Create      │       │ • GetAll      │
│ • Update      │       │ • GetById     │
│ • Delete      │       │ • Filtered    │
└───────┬───────┘       └───────┬───────┘
        │                       │
        │                       │
        ▼                       ▼
┌───────────────────────────────────────┐
│         Command Handlers              │
│  (Business Logic & Validation)        │
└───────────────┬───────────────────────┘
                │
                ▼
┌───────────────────────────────────────┐
│        Infrastructure Layer           │
│           (db.js - Pool)              │
└───────────────┬───────────────────────┘
                │
                ▼
        ┌───────────────┐
        │  PostgreSQL   │
        │   Database    │
        └───────────────┘
```

## 🚀 Quick Start

### Option 1: With Database
```bash
# 1. Install dependencies
npm install

# 2. Configure database (edit .env)
cp .env.example .env

# 3. Initialize database
npm run init-db

# 4. Run the demo
npm start
```

### Option 2: Without Database (Test Structure)
```bash
# Install dependencies
npm install

# Test the CQRS structure
npm run test-structure
```

## 📋 Available Commands

| Command | Description |
|---------|-------------|
| `npm start` | Run the full CQRS demo |
| `npm run init-db` | Initialize PostgreSQL database |
| `npm run dev` | Run with nodemon (auto-reload) |
| `npm run test-structure` | Test pattern without DB |

## 🔧 Key Files Explained

### Commands (Write Side)
- **CreateTaskCommand.js** - Data structure for create action
- **CreateTaskHandler.js** - Business logic for creating tasks
- **UpdateTaskCommand.js** - Data structure for update action
- **UpdateTaskHandler.js** - Business logic for updating tasks
- **DeleteTaskCommand.js** - Data structure for delete action
- **DeleteTaskHandler.js** - Business logic for deleting tasks

### Queries (Read Side)
- **GetTasksQuery.js** - Fetch all tasks with filtering
- **GetTaskByIdQuery.js** - Fetch single task by ID

### Infrastructure
- **db.js** - PostgreSQL connection pool with error handling

## ✨ Features Implemented

- ✅ Complete CRUD operations
- ✅ CQRS pattern separation
- ✅ Input validation
- ✅ Error handling
- ✅ Environment configuration
- ✅ Database initialization script
- ✅ Filtering and pagination
- ✅ Detailed logging
- ✅ Command/Query separation
- ✅ Production-ready structure

## 📚 Documentation Files

- **README.md** - Project overview and quick start
- **SETUP_GUIDE.md** - Detailed setup and troubleshooting
- **examples/README.md** - Usage examples and best practices
- **STRUCTURE.md** - This file (project structure)

## 🎓 Learning Path

1. **Start Here**: Read [README.md](README.md)
2. **Setup**: Follow [SETUP_GUIDE.md](SETUP_GUIDE.md)
3. **Understand**: Run `npm run test-structure`
4. **Practice**: Run `npm start`
5. **Advanced**: Study [examples/api-integration-example.js](examples/api-integration-example.js)

## 🔍 Code Flow Example

### Creating a Task (Write Operation)

```javascript
// 1. User creates a command
const command = new CreateTaskCommand("Title", "Description");

// 2. Handler validates and processes
const handler = new CreateTaskHandler();
const result = await handler.handle(command);

// 3. Database is updated
// INSERT INTO tasks (title, description) VALUES ...

// 4. Result is returned
console.log(result); // { id: 1, title: "Title", ... }
```

### Reading Tasks (Read Operation)

```javascript
// 1. User creates a query
const query = new GetTasksQuery({ status: 'in-progress' });

// 2. Query executes directly
const results = await query.execute();

// 3. Database is queried
// SELECT * FROM tasks WHERE status = 'in-progress'

// 4. Results are returned
console.log(results); // [{ id: 1, ... }, { id: 2, ... }]
```

## 💡 Why CQRS?

| Aspect | Without CQRS | With CQRS |
|--------|-------------|-----------|
| **Read/Write** | Same model | Separate models |
| **Optimization** | One-size-fits-all | Optimized per operation |
| **Scalability** | Coupled scaling | Independent scaling |
| **Complexity** | Simple but rigid | More complex but flexible |
| **Best For** | CRUD apps | Complex domains |

## 🎯 Next Steps

1. **Add Authentication** - Implement user-based commands
2. **Add Events** - Emit events after commands
3. **Add Caching** - Cache query results
4. **Add API Layer** - Build REST/GraphQL API
5. **Add Event Sourcing** - Store events instead of state
6. **Add Multiple Read Models** - Optimize for different views

## 🤝 Contributing Ideas

- Add more complex queries (search, sorting)
- Implement soft delete
- Add task categories/tags
- Add user assignments
- Implement task priorities
- Add due dates and reminders

## 📖 References

- [Martin Fowler - CQRS](https://martinfowler.com/bliki/CQRS.html)
- [Microsoft - CQRS Pattern](https://docs.microsoft.com/en-us/azure/architecture/patterns/cqrs)
- [Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html)
- [Domain-Driven Design](https://www.domainlanguage.com/ddd/)
