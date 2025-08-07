const mongoose = require('mongoose');
const { Schema, model } = mongoose;
const sprintSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true
    },
    projectId: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Project', 
        required: true
    },
    name: {
        type: String,
    },
    isDeleted: {
        type: Boolean,
        default: false,
      },
    isActiveSprint: {
        type: Boolean,
        default: false 
      },
    createdDate: {
        type: Date,
        default: () => Date.now(),
        immutable: true,
    },
  updatedDate: Date,
});
const Sprint = model('Sprint', sprintSchema);
module.exports = Sprint


