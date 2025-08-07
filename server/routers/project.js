const express = require('express');
const { createProject, getProjectDetais, editProject, deleteProject } = require('../controllers/project');

const projectRouter = express.Router()
projectRouter.post('/create/project', createProject)
projectRouter.get('/view/projects', getProjectDetais)
projectRouter.post('/update/project', editProject)
projectRouter.post('/delete/project', deleteProject)

module.exports = {
    projectRouter,
}