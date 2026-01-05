# CQRS Setup Guide

## Prerequisites

1. **PostgreSQL Installation**
   - Install PostgreSQL 12 or higher
   - Remember your postgres user password

2. **Node.js Installation**
   - Node.js 14 or higher
   - npm (comes with Node.js)

## Step-by-Step Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Database Connection

**Option A: Use Environment Variables (Recommended)**
```bash
# Copy the example file
copy .env.example .env

# Edit .env and update with your credentials
DB_USER=postgres
DB_HOST=localhost
DB_NAME=cqrs_demo
DB_PASSWORD=your_actual_password
DB_PORT=5432
```

**Option B: Edit db.js directly**

Update the credentials in `src/infrastructure/db.js`:
```javascript
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'cqrs_demo',
  password: 'your_actual_password',  // <-- Update this
  port: 5432,
});
```

### 3. Create Database

**Using PostgreSQL command line (psql):**
```bash
# Connect to PostgreSQL
psql -U postgres

# Create the database
CREATE DATABASE cqrs_demo;

# Exit psql
\q
```

**Using pgAdmin:**
- Right-click on "Databases"
- Select "Create" → "Database"
- Name: `cqrs_demo`
- Click "Save"

### 4. Initialize Database Tables
```bash
npm run init-db
```

This will:
- Create the `tasks` table
- Insert sample data

### 5. Run the Application
```bash
npm start
```

## Troubleshooting

### Authentication Failed
**Error:** `password authentication failed for user "postgres"`

**Solutions:**
1. Update password in `.env` or `db.js`
2. Reset PostgreSQL password:
   ```bash
   # Windows (as Administrator)
   psql -U postgres
   ALTER USER postgres WITH PASSWORD 'new_password';
   ```

### Database Does Not Exist
**Error:** `database "cqrs_demo" does not exist`

**Solution:**
```bash
psql -U postgres -c "CREATE DATABASE cqrs_demo;"
```

### Connection Refused
**Error:** `connect ECONNREFUSED`

**Solutions:**
1. Ensure PostgreSQL is running:
   ```bash
   # Windows
   net start postgresql-x64-14
   
   # Or check services (services.msc)
   ```
2. Check if PostgreSQL is listening on port 5432

### Port Already in Use
**Error:** `port 5432 is already in use`

**Solution:**
- PostgreSQL might be running on a different port
- Check your PostgreSQL configuration
- Update `DB_PORT` in `.env`

## Quick Test (Without Database)

To verify the code structure without PostgreSQL:
```bash
# View the project structure
npm run validate-structure
```

## Project Structure

```
CQRS/
├── src/
│   ├── commands/           # Write operations
│   │   ├── CreateTaskCommand.js
│   │   ├── CreateTaskHandler.js
│   │   ├── UpdateTaskCommand.js
│   │   ├── UpdateTaskHandler.js
│   │   ├── DeleteTaskCommand.js
│   │   └── DeleteTaskHandler.js
│   ├── queries/            # Read operations
│   │   ├── GetTasksQuery.js
│   │   └── GetTaskByIdQuery.js
│   ├── infrastructure/     # Database
│   │   └── db.js
│   └── index.js           # Entry point
├── scripts/
│   └── init-db.js         # Database setup
├── package.json
└── README.md
```

## Next Steps

Once the setup is complete:
1. Review the code in `src/index.js`
2. Modify the example to suit your needs
3. Add more commands and queries
4. Implement event sourcing (optional)
5. Add REST API layer (optional)

## Need Help?

- Check PostgreSQL logs
- Verify connection with: `psql -U postgres -d cqrs_demo`
- Review error messages carefully
- Ensure firewall allows port 5432
