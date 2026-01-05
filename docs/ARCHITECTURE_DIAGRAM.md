# CQRS Architecture Diagram

## Visual Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                          CLIENT / API LAYER                         │
│                    (Express.js / REST API / GraphQL)                │
└───────────────────────────────┬─────────────────────────────────────┘
                                │
                    ┌───────────┴───────────┐
                    │                       │
                    ▼                       ▼
        ┌──────────────────┐    ┌──────────────────┐
        │   WRITE SIDE     │    │    READ SIDE     │
        │   (Commands)     │    │    (Queries)     │
        └──────────────────┘    └──────────────────┘
                    │                       │
                    │                       │
┌───────────────────▼─────────┐   ┌────────▼────────────────┐
│                             │   │                          │
│  COMMAND HANDLERS           │   │  QUERY HANDLERS          │
│  ┌────────────────────┐    │   │  ┌──────────────────┐   │
│  │ CreateTaskHandler  │    │   │  │ GetTasksQuery    │   │
│  │ • Validate input   │    │   │  │ • Filter/Page    │   │
│  │ • Execute command  │    │   │  │ • Execute query  │   │
│  │ • Return result    │    │   │  │ • Return results │   │
│  └────────────────────┘    │   │  └──────────────────┘   │
│                             │   │                          │
│  ┌────────────────────┐    │   │  ┌──────────────────┐   │
│  │ UpdateTaskHandler  │    │   │  │ GetTaskByIdQuery │   │
│  │ • Validate input   │    │   │  │ • Find by ID     │   │
│  │ • Execute command  │    │   │  │ • Return result  │   │
│  │ • Return result    │    │   │  └──────────────────┘   │
│  └────────────────────┘    │   │                          │
│                             │   └──────────────────────────┘
│  ┌────────────────────┐    │
│  │ DeleteTaskHandler  │    │
│  │ • Validate input   │    │
│  │ • Execute command  │    │
│  │ • Return result    │    │
│  └────────────────────┘    │
│                             │
└─────────────┬───────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────┐
│                   INFRASTRUCTURE                        │
│                                                         │
│  ┌─────────────────────────────────────────────────┐  │
│  │            Database Connection Pool             │  │
│  │  • PostgreSQL Client (pg)                       │  │
│  │  • Connection pooling                           │  │
│  │  • Error handling                               │  │
│  │  • Environment config                           │  │
│  └─────────────────────────────────────────────────┘  │
│                                                         │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
              ┌──────────────────┐
              │   PostgreSQL DB  │
              │                  │
              │  ┌────────────┐  │
              │  │   tasks    │  │
              │  │ ─────────  │  │
              │  │ id         │  │
              │  │ title      │  │
              │  │ description│  │
              │  │ status     │  │
              │  │ created_at │  │
              │  │ updated_at │  │
              │  └────────────┘  │
              │                  │
              └──────────────────┘
```

## Request Flow Diagrams

### Write Operation (Command)

```
User Request
     │
     ▼
┌─────────────────┐
│ CreateTask      │
│ Command         │
│ ┌─────────────┐ │
│ │ title       │ │
│ │ description │ │
│ └─────────────┘ │
└────────┬────────┘
         │
         ▼
┌─────────────────────┐
│ CreateTaskHandler   │
│ 1. Validate input   │
│ 2. Check business   │
│    rules            │
│ 3. Execute SQL      │
│    INSERT           │
└────────┬────────────┘
         │
         ▼
┌─────────────────┐
│ Database        │
│ INSERT task     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Return Result   │
│ { id, title,    │
│   description,  │
│   status, ... } │
└─────────────────┘
```

### Read Operation (Query)

```
User Request
     │
     ▼
┌─────────────────┐
│ GetTasks Query  │
│ ┌─────────────┐ │
│ │ status:     │ │
│ │ 'pending'   │ │
│ │ limit: 10   │ │
│ └─────────────┘ │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Query Executor  │
│ 1. Build SQL    │
│ 2. Add filters  │
│ 3. Execute      │
│    SELECT       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Database        │
│ SELECT tasks    │
│ WHERE status=.. │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Return Results  │
│ [{ id, title,   │
│    status, ... },│
│  { id, title,   │
│    status, ... }]│
└─────────────────┘
```

## Data Flow Comparison

### Traditional (Non-CQRS)
```
┌─────────┐     ┌──────────┐     ┌──────────┐
│ Request │────▶│  Service │────▶│ Database │
└─────────┘     │  Layer   │     └──────────┘
                │ (Mixed   │           │
                │  Logic)  │◀──────────┘
                └──────────┘
                     │
                     ▼
                ┌─────────┐
                │Response │
                └─────────┘
```

### CQRS Pattern
```
                ┌─────────────┐
                │   Request   │
                └──────┬──────┘
                       │
           ┌───────────┴───────────┐
           │                       │
    ┌──────▼──────┐         ┌─────▼──────┐
    │  Command    │         │   Query    │
    │  (Write)    │         │   (Read)   │
    └──────┬──────┘         └─────┬──────┘
           │                       │
    ┌──────▼──────┐         ┌─────▼──────┐
    │  Handler    │         │  Executor  │
    │  Validate   │         │  Filter    │
    │  Execute    │         │  Execute   │
    └──────┬──────┘         └─────┬──────┘
           │                       │
           └───────────┬───────────┘
                       │
                  ┌────▼─────┐
                  │ Database │
                  └────┬─────┘
                       │
                  ┌────▼─────┐
                  │ Response │
                  └──────────┘
```

## Component Interaction

```
┌──────────────────────────────────────────────────────────┐
│                         src/                              │
│  ┌────────────────────────────────────────────────────┐  │
│  │                   index.js                         │  │
│  │            (Orchestrates Commands & Queries)       │  │
│  └───┬────────────────────────────────────────────┬───┘  │
│      │                                            │      │
│      │                                            │      │
│  ┌───▼──────────────┐                 ┌──────────▼────┐ │
│  │   commands/      │                 │   queries/     │ │
│  │  ┌─────────────┐ │                 │ ┌────────────┐│ │
│  │  │ Commands    │ │                 │ │ Queries    ││ │
│  │  │ (DTOs)      │ │                 │ │ (Classes)  ││ │
│  │  └─────────────┘ │                 │ └────────────┘│ │
│  │  ┌─────────────┐ │                 │                │ │
│  │  │ Handlers    │ │                 │                │ │
│  │  │ (Logic)     │ │                 │                │ │
│  │  └──────┬──────┘ │                 │                │ │
│  └─────────┼────────┘                 └────────┬───────┘ │
│            │                                   │         │
│            └────────────┬──────────────────────┘         │
│                         │                                │
│                    ┌────▼────────┐                       │
│                    │infrastructure│                      │
│                    │  ┌────────┐ │                       │
│                    │  │  db.js │ │                       │
│                    │  │ (Pool) │ │                       │
│                    │  └────────┘ │                       │
│                    └─────────────┘                       │
└──────────────────────────────────────────────────────────┘
```

## File Dependencies

```
index.js
├── commands/CreateTaskHandler.js
│   ├── commands/CreateTaskCommand.js
│   └── infrastructure/db.js
├── commands/UpdateTaskHandler.js
│   ├── commands/UpdateTaskCommand.js
│   └── infrastructure/db.js
├── commands/DeleteTaskHandler.js
│   ├── commands/DeleteTaskCommand.js
│   └── infrastructure/db.js
├── queries/GetTasksQuery.js
│   └── infrastructure/db.js
└── queries/GetTaskByIdQuery.js
    └── infrastructure/db.js

infrastructure/db.js
└── pg (PostgreSQL client)
```

## Execution Timeline

```
Time ──────────────────────────────────────────────────────▶

1. Application Start
   │
   ├─▶ Load dependencies
   │
   ├─▶ Initialize database pool
   │
   ├─▶ Create command handlers
   │
   └─▶ Ready to accept requests

2. Create Task (Command)
   │
   ├─▶ User creates CreateTaskCommand
   │
   ├─▶ Handler validates input
   │
   ├─▶ Handler executes INSERT
   │
   ├─▶ Database returns new record
   │
   └─▶ Handler returns result

3. Read Tasks (Query)
   │
   ├─▶ User creates GetTasksQuery
   │
   ├─▶ Query builds SELECT statement
   │
   ├─▶ Query executes on database
   │
   ├─▶ Database returns rows
   │
   └─▶ Query returns results

4. Update Task (Command)
   │
   ├─▶ User creates UpdateTaskCommand
   │
   ├─▶ Handler validates input
   │
   ├─▶ Handler executes UPDATE
   │
   ├─▶ Database returns updated record
   │
   └─▶ Handler returns result

5. Delete Task (Command)
   │
   ├─▶ User creates DeleteTaskCommand
   │
   ├─▶ Handler validates input
   │
   ├─▶ Handler executes DELETE
   │
   ├─▶ Database confirms deletion
   │
   └─▶ Handler returns result
```

## Benefits Visualization

```
┌────────────────────────────────────────────────────────┐
│               CQRS Benefits                            │
├────────────────────────────────────────────────────────┤
│                                                        │
│  📊 SCALABILITY                                        │
│  ┌──────────┐         ┌──────────┐                    │
│  │  Write   │ ──────▶ │  Write   │                    │
│  │  Server  │         │    DB    │                    │
│  └──────────┘         └──────────┘                    │
│                                                        │
│  ┌──────────┐         ┌──────────┐                    │
│  │  Read    │ ──────▶ │  Read    │                    │
│  │ Server 1 │         │   DB 1   │                    │
│  └──────────┘         └──────────┘                    │
│  ┌──────────┐         ┌──────────┐                    │
│  │  Read    │ ──────▶ │  Read    │                    │
│  │ Server 2 │         │   DB 2   │                    │
│  └──────────┘         └──────────┘                    │
│                                                        │
├────────────────────────────────────────────────────────┤
│                                                        │
│  🎯 OPTIMIZATION                                       │
│  Write Side           Read Side                        │
│  • Normalized        • Denormalized                    │
│  • ACID compliance   • Fast queries                    │
│  • Transactions      • Caching                         │
│  • Consistency       • Read replicas                   │
│                                                        │
├────────────────────────────────────────────────────────┤
│                                                        │
│  🔒 SECURITY                                           │
│  • Separate permissions for read/write                │
│  • Command validation                                  │
│  • Audit trail on commands                            │
│  • Query result filtering                             │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

*This diagram provides a comprehensive visual representation of the CQRS architecture implemented in this project.*
