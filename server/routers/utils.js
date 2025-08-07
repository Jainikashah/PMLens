const express = require('express');
const { getDefaultProject, getDefaultSprint } = require('../controllers/utils');

const utilRouter = express.Router()
utilRouter.get('/get/defaultProject', getDefaultProject)
utilRouter.get('/get/defaultSprint', getDefaultSprint)

module.exports = {
    utilRouter,
}