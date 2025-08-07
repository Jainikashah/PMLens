const Utils = require('../data/utils.js')
 
async function getDefaultProject(req, res) {
  try {
    const projectDetails = await Utils.findOne({
        userId: '686fc617eb2b917b48934b96'
    }).select('project') 
 
    res.status(200).json(projectDetails.project.defaultProject);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function getDefaultSprint(req, res) {
  try {
    const sprintDetails = await Utils.findOne({
        userId: '686fc617eb2b917b48934b96'
    }).select('sprint') 
 
    res.status(200).json(sprintDetails.sprint.currentSprint);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
 
module.exports = { 
  getDefaultProject,
  getDefaultSprint
}