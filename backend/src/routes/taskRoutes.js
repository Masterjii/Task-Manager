const express = require('express');

const taskController = require('../controllers/taskController');
const { validateRequest } = require('../middleware/validateRequest');
const {
  validateCreateTask,
  validateUpdateTask
} = require('../validators/taskValidator');
const { asyncHandler } = require('../utils/asyncHandler');

const router = express.Router();

router.get('/', asyncHandler(taskController.getTasks));
router.post('/', validateRequest(validateCreateTask), asyncHandler(taskController.createTask));
router.put('/:id', validateRequest(validateUpdateTask), asyncHandler(taskController.updateTask));
router.delete('/:id', asyncHandler(taskController.deleteTask));

module.exports = router;
