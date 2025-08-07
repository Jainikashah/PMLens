const express = require('express');
const { createTask, getTaskDetais, editTask, deleteTask } = require('../controllers/task');

const taskRouter = express.Router()
taskRouter.post('/create/task', createTask)
taskRouter.get('/view/task', getTaskDetais)
taskRouter.post('/update/task', editTask)
taskRouter.post('/delete/task', deleteTask)

module.exports = {
    taskRouter,
}