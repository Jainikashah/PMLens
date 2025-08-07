const mongoose = require('mongoose');
const { Schema, model } = mongoose;
const labelSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true
    },
    sprintId: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Sprint', 
        required: true
    },
    projectId: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Project', 
        required: true
    },
    title: {
        type: String,
    },
    isDeleted: {
        type: Boolean,
        default: false,
      },
    createdDate: {
        type: Date,
        default: () => Date.now(),
        immutable: true,
    },
    assignee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',  
        default: null,
    },
  updatedDate: Date,
});
const Label = model('Label', labelSchema);
module.exports = Label


