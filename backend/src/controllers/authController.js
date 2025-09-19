const User = require("../models/User");
const Workspace = require("../models/Workspace");
const jwt = require("jsonwebtoken");
const { hashPassword, comparePassword } = require("../utils/bcrypt");

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// ==============================
// Register
// ==============================
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "User already exists" });

    // Hash password
    const hashed = await hashPassword(password);

    // Create user
    const user = await User.create({ name, email, passwordHash: hashed });

    // Create default workspace for the new user with owner
    const workspace = await Workspace.create({
      name: `${user.name}'s Workspace`,
      owner: user._id,
    });

    // Respond with token and workspaceId
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      workspaceId: workspace._id,
      token: generateToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ==============================
// Login
// ==============================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    // Compare password
    const isMatch = await comparePassword(password, user.passwordHash);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Find workspace for this user
    let workspace = await Workspace.findOne({ owner: user._id });

    // If no workspace exists, create a default one with owner
    if (!workspace) {
      workspace = await Workspace.create({
        name: `${user.name}'s Workspace`,
        owner: user._id,
      });
    }

    // Respond with token and workspaceId
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      workspaceId: workspace._id,
      token: generateToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ==============================
// Logout
// ==============================
exports.logout = async (req, res) => {
  try {
    res.json({ message: "Logged out successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ==============================
// Get Profile
// ==============================
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-passwordHash");
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ==============================
// Admin CRUD
// ==============================
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-passwordHash");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, email },
      { new: true }
    ).select("-passwordHash");
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
