const express = require('express');
const router = express.Router();
const taskApiController = require('../controllers/api/taskApiController');

// REST API endpoint URLs representing CRUD operations 
router.get('/tasks', taskApiController.getAllTasks);
router.get('/tasks/:filename', taskApiController.getTask);
router.post('/tasks', taskApiController.createTask);
router.put('/tasks/:filename', taskApiController.updateTask);
router.delete('/tasks/:filename', taskApiController.deleteTask);

module.exports = router;
