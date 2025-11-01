import { Router } from "express";

import Task from "../store/task.js";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 }).lean();
    res.json(tasks);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, description } = req.body;
    if (!title) {
      res.status(400).json({ error: "title is required" });
      return;
    }

    const task = await Task.create({ title, description });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});

export default router;
