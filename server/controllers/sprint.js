const Sprint = require('../data/sprint.js')
const Utils = require('../data/utils.js')

async function createSprint(req, res) {
  try {
    const { sprintName, projectId, isDefault } = req.body;
    const sprint = await Sprint.create({
      userId: '686fc617eb2b917b48934b96',
      projectId: projectId,
      name: sprintName,
      updatedDt: Date.now()
    });
    if(isDefault) {
      const currentSprint = await Utils.findOneAndUpdate(
      { userId: '686fc617eb2b917b48934b96' },
      {
        $set: {
          'sprint.currentSprint': sprint._id,
          'sprint.updatedDate': new Date(), 
        },
        $push: {
          currentSprintHistory: {
            sprintId: sprint._id,
            updatedDate: new Date(),
            status: true
          } 
        },
        $setOnInsert: {
          createddt: new Date()
        }
      },
      { upsert: true, new: true }
    ); 
  }
    res.status(201).json(sprint); // 201 for resource creation
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}


async function getSprintDetais(req, res) {
  try {
    const sprintDetails = await Sprint.find()
      .select('name _id projectId')
      .lean();

    const resp = sprintDetails.map(({ _id, name, projectId }) => ({
      id: _id,
      label: name,
      projectId: projectId
    }));

    res.status(200).json(resp);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function editSprint(req, res) {
  try {
    const { id, sprintName, isDefault } = req.body;
    const updatedSprint = await Sprint.findByIdAndUpdate(
      id,
      {
        name: sprintName,
        updatedDt: Date.now()
      },
      { new: true }
    );
    if(isDefault) {
      const currentSprint = await Utils.findOneAndUpdate(
      { userId: '686fc617eb2b917b48934b96' },
      {
        $set: {
          'sprint.currentSprint': id,
          'sprint.updatedDate': new Date(), 
        },
        $push: {
          currentSprintHistory: {
            sprintId: id,
            updatedDate: new Date(),
            status: true
          } 
        },
        $setOnInsert: {
          createddt: new Date()
        }
      },
      { upsert: true, new: true }
    ); 
  }

    if (!updatedSprint) {
      return res.status(404).json({ message: 'Sprint not found' });
    }
    res.status(200).json(updatedSprint);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function deleteSprint(req, res) {
  try {
    const { id } = req.body;
    const deletedSprint = await Sprint.findByIdAndDelete(id);
    const defaultProject = await Utils.findOneAndUpdate(
      {
      'project.defaultProject': id
    },
    {
      $set: {
        'project.defaultProject': null,
        'project.updatedDate': new Date()
      },
      $push: {
        projectHistory: {
          projectId: id, 
          updatedDate: new Date(),
          status: null
        }
      }
    }
  )

    if (!deletedSprint) {
      return res.status(404).json({ message: 'Sprint not found' });
    }
    res.status(200).json({ message: 'Sprint deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
module.exports = {
  createSprint,
  editSprint,
  deleteSprint,
  getSprintDetais
}