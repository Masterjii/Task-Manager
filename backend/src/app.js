const express = require('express');

const taskRoutes = require('./routes/taskRoutes');
const { errorHandler } = require('./middleware/errorMiddleware');
const { notFoundHandler } = require('./middleware/notFoundMiddleware');

const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Task Manager API is healthy',
    data: {
      uptime: process.uptime()
    }
  });
});

app.use('/tasks', taskRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
