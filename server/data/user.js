const mongoose = require('mongoose');
const { Schema, model } = mongoose;
const userSchema = new Schema({
    name: {
        type: String,
    },
    email: {
        type: String
    },
    password: {
        type: String
    },
    createdDate: {
        type: Date,
        default: () => Date.now(),
        immutable: true,
    },
    isAdmin: {
        type: Boolean,
        default: true
    },
    isDeleted: {
        type: Boolean,
        default: false,
      },
  updatedDate: Date,
});
const User = model('User', userSchema);
module.exports = User


