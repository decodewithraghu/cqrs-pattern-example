# CQRS Quick Reference Card

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Test structure (no DB needed)
npm run test-structure

# Initialize database
npm run init-db

# Run the demo
npm start

# Development mode
npm run dev
```

---

## 📂 File Structure Quick Guide

```
src/
├── commands/              # WRITE operations
│   ├── *Command.js       # Data structures
│   └── *Handler.js       # Business logic
├── queries/              # READ operations
│   └── *Query.js         # Query classes
└── infrastructure/       # Database
    └── db.js             # Connection pool
```

---

## 💡 Creating a New Command (Write)

### 1. Create Command Class
```javascript
// src/commands/MyCommand.js
class MyCommand {
  constructor(param1, param2) {
    this.param1 = param1;
    this.param2 = param2;
  }
}
module.exports = { MyCommand };
```

### 2. Create Handler
```javascript
// src/commands/MyHandler.js
const db = require('../infrastructure/db');
const { MyCommand } = require('./MyCommand');

class MyHandler {
  async handle(command) {
    // 1. Validate
    if (!command.param1) {
      throw new Error('Param1 required');
    }
    
    // 2. Execute
    const query = 'INSERT INTO ...';
    const result = await db.query(query, [/*...*/]);
    
    // 3. Return
    return result.rows[0];
  }
}
module.exports = { MyHandler, MyCommand };
```

### 3. Use It
```javascript
const { MyHandler, MyCommand } = require('./commands/MyHandler');

const handler = new MyHandler();
const command = new MyCommand('value1', 'value2');
const result = await handler.handle(command);
```

---

## 📖 Creating a New Query (Read)

### 1. Create Query Class
```javascript
// src/queries/MyQuery.js
const db = require('../infrastructure/db');

class MyQuery {
  constructor(filters = {}) {
    this.filters = filters;
  }
  
  async execute() {
    // 1. Build query
    let query = 'SELECT * FROM table';
    const params = [];
    
    // 2. Add filters
    if (this.filters.field) {
      query += ' WHERE field = $1';
      params.push(this.filters.field);
    }
    
    // 3. Execute
    const result = await db.query(query, params);
    
    // 4. Return
    return result.rows;
  }
}
module.exports = { MyQuery };
```

### 2. Use It
```javascript
const { MyQuery } = require('./queries/MyQuery');

const query = new MyQuery({ field: 'value' });
const results = await query.execute();
```

---

## 🎯 CQRS Cheat Sheet

| Aspect | Commands (Write) | Queries (Read) |
|--------|-----------------|----------------|
| **Purpose** | Modify state | Retrieve data |
| **Pattern** | Command + Handler | Query class |
| **Validation** | Required | Optional |
| **Returns** | Modified entity | Data rows |
| **Side effects** | Yes (writes DB) | No (read-only) |
| **Caching** | No | Yes |
| **Example** | CreateTask | GetTasks |

---

## 📝 Common Patterns

### Validation Pattern
```javascript
if (!value || value.trim().length === 0) {
  throw new Error('Value is required');
}

if (value.length > 255) {
  throw new Error('Value too long');
}
```

### Dynamic Update Pattern
```javascript
const fields = [];
const values = [];
let paramIndex = 1;

if (updates.field1) {
  fields.push(`field1 = $${paramIndex++}`);
  values.push(updates.field1);
}

const query = `UPDATE table SET ${fields.join(', ')} WHERE id = $${paramIndex}`;
values.push(id);
```

### Pagination Pattern
```javascript
let query = 'SELECT * FROM table';

if (filters.limit) {
  query += ` LIMIT $${paramIndex++}`;
  params.push(filters.limit);
}

if (filters.offset) {
  query += ` OFFSET $${paramIndex++}`;
  params.push(filters.offset);
}
```

---

## 🔧 Database Connection

### Basic Usage
```javascript
const db = require('./infrastructure/db');

// Query
const result = await db.query('SELECT * FROM tasks');

// With params
const result = await db.query(
  'SELECT * FROM tasks WHERE id = $1',
  [taskId]
);
```

### Environment Variables
```bash
# .env file
DB_USER=postgres
DB_HOST=localhost
DB_NAME=cqrs_demo
DB_PASSWORD=your_password
DB_PORT=5432
```

---

## 🐛 Common Errors & Solutions

### Error: Authentication Failed
```bash
# Solution: Update password in .env or db.js
DB_PASSWORD=your_actual_password
```

### Error: Database Does Not Exist
```bash
# Solution: Create database
psql -U postgres -c "CREATE DATABASE cqrs_demo;"
```

### Error: Connection Refused
```bash
# Solution: Start PostgreSQL
net start postgresql-x64-14
```

### Error: No Handler for Command
```javascript
// Solution: Ensure proper exports
module.exports = { Handler, Command };
```

---

## 📊 SQL Quick Reference

### Create Table
```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Insert
```sql
INSERT INTO tasks (title, description)
VALUES ($1, $2)
RETURNING *;
```

### Select
```sql
SELECT * FROM tasks
WHERE status = $1
ORDER BY created_at DESC
LIMIT 10 OFFSET 0;
```

### Update
```sql
UPDATE tasks
SET status = $1, updated_at = CURRENT_TIMESTAMP
WHERE id = $2
RETURNING *;
```

### Delete
```sql
DELETE FROM tasks
WHERE id = $1
RETURNING id;
```

---

## 🎓 Best Practices

### ✅ DO:
- Validate all command inputs
- Use parameterized queries
- Return meaningful results
- Log command execution
- Handle errors gracefully
- Use descriptive names
- Keep handlers focused
- Separate read/write logic

### ❌ DON'T:
- Skip validation
- Use string concatenation for SQL
- Return query results from commands
- Mix read and write in same handler
- Ignore errors
- Use generic names
- Make handlers too complex
- Couple commands and queries

---

## 🔗 Useful Links

- **Setup Guide**: [SETUP_GUIDE.md](SETUP_GUIDE.md)
- **Architecture**: [ARCHITECTURE_DIAGRAM.md](ARCHITECTURE_DIAGRAM.md)
- **Examples**: [examples/README.md](examples/README.md)
- **Structure**: [STRUCTURE.md](STRUCTURE.md)

---

## 📞 Quick Help

```bash
# Test without database
npm run test-structure

# View project structure
tree /F

# Check PostgreSQL status
net start | findstr postgres

# Connect to database
psql -U postgres -d cqrs_demo
```

---

## 🎯 Testing Checklist

- [ ] Dependencies installed (`npm install`)
- [ ] Database created (`CREATE DATABASE cqrs_demo`)
- [ ] Environment configured (`.env` file)
- [ ] Tables initialized (`npm run init-db`)
- [ ] Structure test passed (`npm run test-structure`)
- [ ] Full demo working (`npm start`)

---

*Keep this card handy for quick reference while developing with CQRS pattern!*
