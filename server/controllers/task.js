const Task = require('../data/task.js')

async function createTask(req, res) {
  try {
    const { taskTitle, taskDescription, projectId, labelId, taskPriority, taskAssignee, taskEstimation, taskDueDate } = req.body;
    const task = await Task.create({
      userId: '686fc617eb2b917b48934b96',
      labelId: labelId,
      projectId: projectId,
      title: taskTitle,
      description: taskDescription, 
      priority: taskPriority,
      assignee: '686fc617eb2b917b48934b96',
      assigner: '686fc617eb2b917b48934b96',
      timeEstimation: taskEstimation ? taskEstimation : '00',
      dueDate: taskDueDate,
      updatedDt: Date.now()
    });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}


async function getTaskDetais(req, res) {
  try {
    const taskDetails = await Task.find()
      .select('title description priority assignee status timeEstimation dueDate timeTaken _id labelId')
      .lean();

    const resp = taskDetails.map(({ _id, title, description, priority, assignee, timeEstimation, dueDate, labelId, status }) => ({
      id: _id,
      labelId: labelId,
      taskTitle: title,
      taskDescription: description, 
      taskPriority: priority,
      taskAssignee: assignee,
      taskEstimation: timeEstimation,
      taskDueDate: dueDate,
      status: status
    }));

    res.status(200).json(resp);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function editTask(req, res) {
  try {
    const { id, taskTitle, taskDescription, labelId, taskPriority, taskAssignee, taskEstimation, taskDueDate } = req.body;
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      {
        name: taskTitle,  
        labelId: labelId,
        title: taskTitle,
        description: taskDescription, 
        priority: taskPriority,
        assignee: taskAssignee,
        assigner: '686fc617eb2b917b48934b96',
        timeEstimation: taskEstimation,
        dueDate: taskDueDate,
        updatedDt: Date.now()
      },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function deleteTask(req, res) {
  try {
    const { id } = req.body;
    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
module.exports = {
  createTask,
  editTask,
  deleteTask,
  getTaskDetais
}