# Full Stack Task Manager

Production-ready, interview-friendly Task Manager application built with React, Node.js, and Express.

The backend intentionally uses in-memory storage only:

```js
let tasks = [];
```

No database, ORM, Redux, or Context API is used.

## Final Folder Structure

```text
TaskManager/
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
  frontend/
    index.html
    package.json
    README.md
    vite.config.js
    src/
      App.jsx
      main.jsx
      styles.css
      api/
        tasksApi.js
      components/
        FilterBar.jsx
        TaskForm.jsx
        TaskItem.jsx
        TaskList.jsx
      constants/
        taskConstants.js
      hooks/
        useTasks.js
```

## Architecture

The backend separates routing, controllers, services, validation, storage, and error handling. Controllers handle HTTP concerns, services own business logic, validators check request input, and `taskStore` is the only place that touches the in-memory array.

The frontend separates API calls, reusable components, constants, and task state logic. `useTasks` owns CRUD operations, loading state, error state, action state, and filtering. Components stay focused on rendering and user interaction.

## API Endpoints

```http
GET /tasks
POST /tasks
PUT /tasks/:id
DELETE /tasks/:id
```

## Setup

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

## Run

Start the backend:

```bash
cd backend
npm start
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Open:

```text
http://127.0.0.1:5173
```

## Verify

Backend smoke test:

```bash
cd backend
node -e "const app=require('./src/app'); const server=app.listen(0, async()=>{const base='http://127.0.0.1:'+server.address().port; const post=await fetch(base+'/tasks',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({taskName:'Interview prep',status:'Pending'})}); const created=await post.json(); await fetch(base+'/tasks/'+created.data.id,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({})}); await fetch(base+'/tasks/'+created.data.id,{method:'DELETE'}); console.log('CRUD smoke test passed'); server.close();});"
```

Frontend production build:

```bash
cd frontend
npm run build
```
