const mongoose = require('mongoose');
const { Schema, model } = mongoose;
const taskSchema = new Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true
  },
  labelId: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Label', 
    required: true
  },
  projectId: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Project', 
    required: true
  },
  title: String,
  description: String,
  priority: {
    type: String, 
    default: 'medium'
  },
  status: {
    type: Boolean,
    default: false
  },
  isDeleted: {
    type: Boolean,
    default: false,
  },
  assignee: String,
  assigner: String,
  timetaken: {
    type: String,
    default: '0d 0h 0m'
  },
  timeEstimation: String,
  // label: String,
  // sprint: [String],
  dueDate: Date,
  serialNo: String,
  createdDate: {
    type: Date,
    default: () => Date.now(),
    immutable: true,
  },
  updatedDate: Date,
});
const Task = model('Task', taskSchema);
module.exports = Task


