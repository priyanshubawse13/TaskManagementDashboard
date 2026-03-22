const express = require('express');
const router = express.Router();
const {
  getTasks, getTask, getTaskStats,
  createTask, updateTask, deleteTask
} = require('../controllers/taskController');
const auth = require('../middleware/auth');
const { validateTask } = require('../middleware/validate');

// All routes require authentication
router.use(auth);

router.get('/stats', getTaskStats);
router.get('/', getTasks);
router.get('/:id', getTask);
router.post('/', validateTask, createTask);
router.put('/:id', validateTask, updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
