const express = require("express");
const { createProject, getProjects, getProjectById, updateProject, deleteProject } = require("../controllers/projectController");
const authMiddleware = require("../utils/authMiddleware");

const router = express.Router();

// Create project
router.post("/", authMiddleware, createProject);

// Get all projects by workspace
router.get("/workspace/:workspaceId", authMiddleware, getProjects);

// Get single project
router.get("/:id", authMiddleware, getProjectById);

// Update project
router.put("/:id", authMiddleware, updateProject);

// Delete project
router.delete("/:id", authMiddleware, deleteProject);

module.exports = router;
