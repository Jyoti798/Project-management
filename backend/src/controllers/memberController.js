const Member = require("../models/Member");

// Add a member
exports.addMember = async (req, res) => {
  try {
    const { userId, workspaceId, role } = req.body;
    const member = await Member.create({ user: userId, workspace: workspaceId, role });
    res.status(201).json(member);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get members of a workspace
exports.getMembers = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const members = await Member.find({ workspace: workspaceId }).populate("user", "name email");
    res.json(members);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update member role
exports.updateMember = async (req, res) => {
  try {
    const { role } = req.body;
    const member = await Member.findByIdAndUpdate(req.params.id, { role }, { new: true });
    res.json(member);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Remove a member
exports.deleteMember = async (req, res) => {
  try {
    await Member.findByIdAndDelete(req.params.id);
    res.json({ message: "Member removed successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
