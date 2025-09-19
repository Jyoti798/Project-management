const Workspace = require("../models/Workspace");
const Member = require("../models/Member");

// Create workspace
exports.createWorkspace = async (req, res) => {
  try {
    const { name } = req.body;
    const workspace = await Workspace.create({ name, owner: req.user._id, members: [req.user._id] });
    await Member.create({ user: req.user._id, workspace: workspace._id, role: "owner" });
    res.status(201).json(workspace);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all workspaces for user
exports.getWorkspaces = async (req, res) => {
  try {
    const workspaces = await Workspace.find({ members: req.user._id });
    res.json(workspaces);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update workspace
exports.updateWorkspace = async (req, res) => {
  try {
    const { name } = req.body;
    const workspace = await Workspace.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true }
    );
    res.json(workspace);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete workspace
exports.deleteWorkspace = async (req, res) => {
  try {
    await Workspace.findByIdAndDelete(req.params.id);
    res.json({ message: "Workspace deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
