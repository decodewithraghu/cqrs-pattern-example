# CQRS Pattern Example

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-13%2B-blue)](https://www.postgresql.org/)

A practical, production-ready implementation of **CQRS (Command Query Responsibility Segregation)** pattern in Node.js with PostgreSQL, following Clean Architecture and SOLID principles.

## 🎯 What is CQRS?

CQRS separates read and write operations into different models:
- **Commands**: Handle write operations (Create, Update, Delete)
- **Queries**: Handle read operations (Select)

This separation allows for:
- Independent scaling of read and write workloads
- Optimized data models for different use cases
- Better security through clear operation boundaries
- Simplified business logic

## ✨ Key Features

- ✅ **CQRS Pattern** - Clear separation of commands and queries
- ✅ **SOLID Principles** - Dependency injection, single responsibility, etc.
- ✅ **Clean Architecture** - Layered structure (Application, Domain, Infrastructure)
- ✅ **Repository Pattern** - Abstract data access layer
- ✅ **Dependency Injection** - Loosely coupled components
- ✅ **Environment Configuration** - Secure credential management
- ✅ **Error Handling** - Comprehensive validation and error management
- ✅ **Database Management** - Automated initialization and migration

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md) | Step-by-step setup and troubleshooting |
| [docs/ARCHITECTURE_DIAGRAM.md](docs/ARCHITECTURE_DIAGRAM.md) | Visual architecture diagrams |
| [docs/FOLDER_STRUCTURE.md](docs/FOLDER_STRUCTURE.md) | Clean architecture folder organization |
| [docs/SOLID_PRINCIPLES.md](docs/SOLID_PRINCIPLES.md) | SOLID principles implementation details |
| [docs/STRUCTURE.md](docs/STRUCTURE.md) | Complete project structure |
| [docs/QUICK_REFERENCE.md](docs/QUICK_REFERENCE.md) | Developer quick reference card |
| [examples/](examples/) | Practical usage examples |

## Project Structure

```
src/
  ├── application/          # Application Layer (Use Cases)
  │   ├── commands/        # Command DTOs
  │   ├── handlers/        # Command handlers with business logic
  │   └── queries/         # Query objects for reads
  ├── domain/              # Domain Layer (Business Rules)
  │   └── repositories/    # Repository interfaces
  ├── infrastructure/      # Infrastructure Layer
  │   ├── db.js           # Database connection
  │   └── PostgresTaskRepository.js  # Repository implementation
  └── index.js            # Entry point

docs/                     # Documentation
examples/                 # Usage examples
scripts/                  # Utility scripts
```

See [docs/FOLDER_STRUCTURE.md](docs/FOLDER_STRUCTURE.md) for detailed explanation.

## 🚀 Quick Start

### Prerequisites

- Node.js 14.x or higher
- PostgreSQL 13.x or higher
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/decodewithraghu/cqrs-pattern-example.git
   cd cqrs-pattern-example
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your PostgreSQL credentials
   ```

4. **Initialize database**:
   ```bash
   npm run init-db
   ```

5. **Run the demo**:
   ```bash
   npm start
   ```

## 📖 Usage Example

```javascript
const { PostgresTaskRepository } = require('./infrastructure/PostgresTaskRepository');
const { CreateTaskHandler } = require('./application/handlers/CreateTaskHandler');
const { CreateTaskCommand } = require('./application/commands/CreateTaskCommand');
const { GetTasksQuery } = require('./application/queries/GetTasksQuery');

// Setup repository with dependency injection
const repository = new PostgresTaskRepository();

// Create a task
const createHandler = new CreateTaskHandler(repository);
const command = new CreateTaskCommand("Learn CQRS", "Master the pattern");
const task = await createHandler.handle(command);

// Query tasks
const query = new GetTasksQuery(repository, { status: 'pending' });
const tasks = await query.execute();
```

## 🏗️ Architecture Highlights

### Dependency Injection
```javascript
// High-level modules depend on abstractions
class CreateTaskHandler {
  constructor(repository) {  // ITaskRepository interface
    this.repository = repository;
  }
}
```

### Repository Pattern
```javascript
// Abstract interface
class ITaskRepository {
  async create(taskData) { }
  async findById(id) { }
}

// Concrete implementation
class PostgresTaskRepository extends ITaskRepository {
  async create(taskData) {
    // PostgreSQL-specific implementation
  }
}
```

## 🧪 Testing

The modular architecture makes testing straightforward:

```javascript
// Unit test with mock repository
class MockTaskRepository extends ITaskRepository {
  async create(taskData) {
    return { id: 1, ...taskData };
  }
}

const mockRepo = new MockTaskRepository();
const handler = new CreateTaskHandler(mockRepo);
const result = await handler.handle(command);
```

## 📦 Available Commands

| Command | Description |
|---------|-------------|
| `npm start` | Run the CQRS demo |
| `npm run init-db` | Initialize the database |
| `npm run dev` | Run with nodemon (auto-reload) |
| `npm run test-structure` | Test the structure without database |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by Clean Architecture principles by Robert C. Martin
- CQRS pattern by Greg Young
- SOLID principles by Robert C. Martin

## 📞 Support

- 📖 [Documentation](docs/)
- 🐛 [Issue Tracker](https://github.com/decodewithraghu/cqrs-pattern-example/issues)
- 💬 [Discussions](https://github.com/decodewithraghu/cqrs-pattern-example/discussions)

## ⭐ Show Your Support

Give a ⭐️ if this project helped you learn CQRS and Clean Architecture!

---

**Made with ❤️ for learning CQRS, Clean Architecture, and SOLID principles**

## Benefits of CQRS

1. **Separation of Concerns**: Read and write logic are independent
2. **Scalability**: Can scale read and write databases separately
3. **Optimization**: Optimize queries and commands independently
4. **Flexibility**: Different data models for reads and writes

## License

MIT
