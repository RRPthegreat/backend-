const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// Web Router mapping view files
router.get('/', taskController.index);
router.post('/create', taskController.create);
router.get('/file/:filename', taskController.show);
router.get('/edit/:filename', taskController.edit);
router.post('/update', taskController.update);
router.get('/delete/:filename', taskController.delete);

module.exports = router;
