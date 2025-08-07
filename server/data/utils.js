// const mongoose = require('mongoose');
// const { Schema, model } = mongoose;
// const utilsSchema = new Schema({
//     userId: {
//         type: mongoose.Schema.Types.ObjectId, 
//         ref: 'User', 
//         required: true
//     },
//     sprint: {
//         currentSprint: {
//             type: mongoose.Schema.Types.ObjectId,
//             ref: 'Sprint'
//         },
//         updatedDate: {
//             type: Date, 
//         }
//     },
//     project: {
//         defaultProject: {
//             type: mongoose.Schema.Types.ObjectId,
//             ref: 'Project'
//         },
//         updatedDate: {
//             type: Date, 
//         }
//     }, 
// });
// const Utils = model('Utils', utilsSchema);
// module.exports = Utils


const mongoose = require('mongoose');
const { Schema, model } = mongoose;

const utilsSchema = new Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true
  },

  sprint: {
    currentSprint: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Sprint'
    },
    updatedDate: {
      type: Date
    }
  },

  currentSprintHistory: [{
    sprintId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Sprint'
    },
    updatedDate: {
      type: Date,
      default: Date.now
    },
    status: {
        type: Boolean,
        default: null
    }
  }],

  project: {
    defaultProject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project'
    },
    updatedDate: {
      type: Date
    }
  },

  defaultProjectHistory: [{
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project'
    },
    updatedDate: {
      type: Date,
      default: Date.now
    },
    status: {
        type: Boolean,
        default: null
    }
  }],

  createddt: {
    type: Date,
    default: Date.now
  }
});

const Utils = model('Utils', utilsSchema);
module.exports = Utils;
