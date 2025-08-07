const express = require('express');
const { createSprint, getSprintDetais, editSprint, deleteSprint } = require('../controllers/sprint');

const sprintRouter = express.Router()
sprintRouter.post('/create/sprint', createSprint)
sprintRouter.get('/view/sprints', getSprintDetais)
sprintRouter.post('/update/sprint', editSprint)
sprintRouter.post('/delete/sprint', deleteSprint)

module.exports = {
    sprintRouter,
}