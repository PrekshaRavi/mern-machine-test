const express = require("express");
const Agent = require("../models/Agent");
const Task = require("../models/Task");

const router = express.Router();

router.post("/add", async (req, res) => {
  try {
    const agent = new Agent(req.body);
    await agent.save();
    res.json({ message: "Agent added successfully" });
  } catch {
    res.status(400).json({ message: "Error adding agent" });
  }
});

router.get("/", async (req, res) => {
  const agents = await Agent.find();
  res.json(agents);
});

router.get("/:id/tasks", async (req, res) => {
  try {
    const tasks = await Task.find({ agentId: req.params.id });
    res.json(tasks);
  } catch {
    res.status(500).json({ message: "Error fetching tasks" });
  }
});

module.exports = router;
