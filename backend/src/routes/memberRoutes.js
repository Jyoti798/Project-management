// src/routes/memberRoutes.js
const express = require("express");
const { addMember, getMembers } = require("../controllers/memberController");
const authMiddleware = require("../utils/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, addMember);
router.get("/:workspaceId", authMiddleware, getMembers);

module.exports = router;
