# Task API — NestJS Learning Project

A simple REST API built with [NestJS](https://nestjs.com) to learn core concepts: **modules**, **controllers**, **services**, **DTOs**, and **validation**.

> Data is stored in memory (no database yet). Restarting the server resets all tasks.

---

## What You'll Learn

| Concept | Where to look |
|---------|----------------|
| App bootstrap & global pipes | `src/main.ts` |
| Root module & feature modules | `src/app.module.ts`, `src/task/task.module.ts` |
| HTTP routes (Controller) | `src/task/task.controller.ts` |
| Business logic (Service) | `src/task/task.service.ts` |
| Request validation (DTO) | `src/task/dto/create-task.dto.ts` |
| TypeScript interfaces | `src/task/task.interface.ts` |

---

## Project Structure

```
src/
├── main.ts                 # App entry point — server start + ValidationPipe
├── app.module.ts           # Root module — imports TaskModule
├── app.controller.ts       # Default routes (/, /nameste/v1)
├── app.service.ts
└── task/
    ├── task.module.ts      # Task feature module
    ├── task.controller.ts  # GET /tasks, GET /tasks/:id, POST /tasks
    ├── task.service.ts     # Task business logic (in-memory store)
    ├── task.interface.ts   # Task type definition
    └── dto/
        ├── create-task.dto.ts   # POST body validation
        └── update-task.dto.ts   # Ready for future PATCH endpoint
```

---

## How NestJS Request Flow Works

```
HTTP Request
     ↓
Controller  (@Get, @Post — routes define karta hai)
     ↓
Service     (@Injectable — business logic)
     ↓
Data        (abhi array, baad me database)
     ↓
Response    (JSON automatically serialize hota hai)
```

**Dependency Injection:** NestJS constructor me `TaskService` khud inject karta hai. Tum manually `new TaskService()` nahi likhte.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
cd task-api
npm install
npm run start:dev
```

Server runs at **http://localhost:3000**

---

## API Endpoints

### App routes

| Method | URL | Description |
|--------|-----|-------------|
| `GET` | `/` | Hello World |
| `GET` | `/nameste/v1` | Namaste message |

### Task routes

| Method | URL | Description |
|--------|-----|-------------|
| `GET` | `/tasks` | Get all tasks |
| `GET` | `/tasks/:id` | Get task by ID |
| `POST` | `/tasks` | Create a new task |

---

## Try It with curl

**Get all tasks**
```bash
curl http://localhost:3000/tasks
```

**Get task by ID**
```bash
curl http://localhost:3000/tasks/1
```

**Create a task**
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Write unit tests"}'
```

**Invalid request** (empty title → 400 Bad Request)
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": ""}'
```

**Task not found** (404)
```bash
curl http://localhost:3000/tasks/999
```

---

## Key Concepts Explained

### Module
Groups related code. `TaskModule` has its own controller and service.

### Controller
Handles HTTP. Maps URLs to service methods. No business logic here.

### Service
Contains business logic. `@Injectable()` lets NestJS inject it anywhere.

### DTO (Data Transfer Object)
Defines and validates incoming data. Uses `class-validator` decorators:

```typescript
@IsString()
@IsNotEmpty()
title: string;
```

### ValidationPipe
Registered globally in `main.ts`. Validates every `@Body()` against DTO rules before your controller runs.

### ParseIntPipe
Converts URL params like `"abc"` → rejects with 400; `"1"` → `1`.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run start:dev` | Dev server with hot reload |
| `npm run build` | Compile TypeScript |
| `npm run start:prod` | Run compiled app |
| `npm run test` | Unit tests |
| `npm run lint` | ESLint |

---

## Next Steps (when you're ready)

1. **PATCH /tasks/:id** — use `UpdateTaskDto` (already prepared)
2. **DELETE /tasks/:id** — remove a task
3. **Database** — TypeORM or Prisma instead of in-memory array
4. **Swagger** — auto API docs with `@nestjs/swagger`

---

## Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [Controllers](https://docs.nestjs.com/controllers)
- [Providers & Services](https://docs.nestjs.com/providers)
- [Validation](https://docs.nestjs.com/techniques/validation)
- [Modules](https://docs.nestjs.com/modules)

---

## License

UNLICENSED — personal learning project.
