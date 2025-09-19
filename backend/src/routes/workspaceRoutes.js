// src/routes/workspaceRoutes.js
const express = require("express");
const { createWorkspace, getWorkspaces } = require("../controllers/workspaceController");
const authMiddleware = require("../utils/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, createWorkspace);
router.get("/", authMiddleware, getWorkspaces);

module.exports = router;
