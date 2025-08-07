const express = require('express');
const { createLabel, getLabelDetais, editLabel, deleteLabel } = require('../controllers/label');

const labelRouter = express.Router()
labelRouter.post('/create/label', createLabel)
labelRouter.get('/view/labels', getLabelDetais)
labelRouter.post('/update/label', editLabel)
labelRouter.post('/delete/label', deleteLabel)

module.exports = {
    labelRouter,
}