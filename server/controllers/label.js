const Label = require('../data/label.js')

async function createLabel(req, res) {
  try {
    const { title, sprintId, assignee, projectId } = req.body;
    const label = await Label.create({
      userId: '686fc617eb2b917b48934b96',
      sprintId: sprintId,
      title: title,
      projectId: projectId,
      assignee: assignee ? assignee : '686fc617eb2b917b48934b96',
      updatedDt: Date.now()
    });
    res.status(201).json(label); // 201 for resource creation
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}


async function getLabelDetais(req, res) {
  try {
    const labelDetails = await Label.find()
      .select('title sprintId assignee _id projectId')
      .lean();

    const resp = labelDetails.map(({ _id, title, sprintId, assignee, projectId }) => ({
      id: _id,
      title: title,
      sprintId: sprintId,
      assignee,
      projectId
    }));

    res.status(200).json(resp);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function editLabel(req, res) {
  try {
    const { labelTitle, id } = req.body;
    const updatedLabel = await Label.findByIdAndUpdate(
      id,
      {
        title: labelTitle,
        updatedDt: Date.now()
      },
      { new: true }
    );

    if (!updatedLabel) {
      return res.status(404).json({ message: 'Label not found' });
    }

    res.status(200).json(updatedLabel);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function deleteLabel(req, res) {
  try {
    const { id } = req.body;
    const deletedLabel = await Label.findByIdAndDelete(id);
    if (!deletedLabel) {
      return res.status(404).json({ message: 'Label not found' });
    }
    res.status(200).json({ message: 'Label deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
module.exports = {
  createLabel,
  editLabel,
  deleteLabel,
  getLabelDetais
}