import mongoose from "mongoose";
import Task from "../models/Task.js";

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const buildTaskPayload = (body) => {
  const allowedCategories = ["physical", "work"];
  const allowedPriorities = ["low", "medium", "high"];

  const payload = {};

  if (body.title !== undefined) payload.title = String(body.title).trim();
  if (body.description !== undefined) payload.description = String(body.description).trim();
  if (body.category !== undefined && allowedCategories.includes(body.category)) payload.category = body.category;
  if (body.priority !== undefined && allowedPriorities.includes(body.priority)) payload.priority = body.priority;
  if (body.dueDate !== undefined) payload.dueDate = body.dueDate ? new Date(body.dueDate) : null;
  if (body.isDone !== undefined) payload.isDone = Boolean(body.isDone);

  return payload;
};

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to fetch tasks" });
  }
};

export const createTask = async (req, res) => {
  try {
    const payload = buildTaskPayload(req.body);

    if (!payload.title) {
      return res.status(400).json({ message: "Task title is required" });
    }

    const task = await Task.create({
      ...payload,
      user: req.user._id,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to create task" });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    const payload = buildTaskPayload(req.body);

    if (payload.title !== undefined && !payload.title) {
      return res.status(400).json({ message: "Task title cannot be empty" });
    }

    const task = await Task.findOneAndUpdate(
      { _id: id, user: req.user._id },
      payload,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to update task" });
  }
};

export const toggleTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    const task = await Task.findOne({ _id: id, user: req.user._id });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.isDone = !task.isDone;
    await task.save();

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to update task status" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    const task = await Task.findOneAndDelete({ _id: id, user: req.user._id });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to delete task" });
  }
};

export const clearCompletedTasks = async (req, res) => {
  try {
    const result = await Task.deleteMany({ user: req.user._id, isDone: true });
    res.json({
      message: "Completed tasks cleared",
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to clear completed tasks" });
  }
};
