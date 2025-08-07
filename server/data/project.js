const mongoose = require('mongoose');
const { Schema, model } = mongoose;
const projectSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true
    },
    name: {
        type: String,
    },
    createdDate: {
        type: Date,
        default: () => Date.now(),
        immutable: true,
    },
    isDeleted: {
        type: Boolean,
        default: false,
      },
  updatedDate: Date,
});
const Project = model('Project', projectSchema);
module.exports = Project


