# Task Manager Backend

Minimal production-ready Task Manager API built with Node.js and Express.js.

## Folder Structure

```text
backend/
  package.json
  README.md
  src/
    app.js
    server.js
    config/
      env.js
    constants/
      taskStatus.js
    controllers/
      taskController.js
    errors/
      AppError.js
    middleware/
      errorMiddleware.js
      notFoundMiddleware.js
      validateRequest.js
    routes/
      taskRoutes.js
    services/
      taskService.js
    storage/
      taskStore.js
    utils/
      apiResponse.js
      asyncHandler.js
    validators/
      taskValidator.js
```

## Run Instructions

```bash
cd backend
npm install
npm run dev
```

For production:

```bash
npm start
```

The API runs on `http://localhost:3000` by default. Set `PORT` to override it.

## API Endpoints

### Health Check

```http
GET /health
```

### Get Tasks

```http
GET /tasks
```

### Create Task

```http
POST /tasks
Content-Type: application/json

{
  "taskName": "Write API docs",
  "status": "Pending"
}
```

### Toggle Task Status

```http
PUT /tasks/:id
Content-Type: application/json

{}
```

### Update Task Status

```http
PUT /tasks/:id
Content-Type: application/json

{
  "status": "Completed"
}
```

### Delete Task

```http
DELETE /tasks/:id
```

## Response Format

Success:

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "message": "Validation failed",
  "details": {}
}
```

## Notes

- Storage is intentionally in-memory only: `let tasks = [];`.
- No database or ORM is used.
- Task IDs are generated with Node.js `crypto.randomUUID()`.
- Valid statuses are `Pending` and `Completed`.
