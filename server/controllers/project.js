const Project = require('../data/project.js')
const Utils = require('../data/utils.js')

async function createProject(req, res) {
  try {
    const { projectName, isDefault } = req.body;
    const project = await Project.create({
      userId: '686fc617eb2b917b48934b96',
      name: projectName,
      updatedDt: Date.now()
    });

    if(isDefault) {
      const defaultProject = await Utils.findOneAndUpdate(
      { userId: '686fc617eb2b917b48934b96' },
      {
        $set: {
          'project.defaultProject': project._id,
          'project.updatedDate': new Date(), 
        },
        $push: {
          defaultProjectHistory: {
            projectId: project._id,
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
    res.status(201).json(project); // 201 for resource creation
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}


async function getProjectDetais(req, res) {
  try {
    const projectDetails = await Project.find()
      .select('name _id')
      .lean();

    const resp = projectDetails.map(({ _id, name }) => ({
      id: _id,
      label: name 
    }));

    res.status(200).json(resp);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function editProject(req, res) {
  try {
    const { projectName, id,isDefault } = req.body;
    const updatedProject = await Project.findByIdAndUpdate(
      id,
      {
        name: projectName,
        isDefault,
        updatedDt: Date.now()
      },
      { new: true }
    );

    if (!updatedProject) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.status(200).json(updatedProject);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function deleteProject(req, res) {
  try {
    const { id } = req.body;
    const deletedProject = await Project.findByIdAndDelete(id);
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


    if (!deletedProject) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.status(200).json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
module.exports = {
  createProject,
  editProject,
  deleteProject,
  getProjectDetais
}