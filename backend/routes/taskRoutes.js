import express from "express";
import {
  clearCompletedTasks,
  createTask,
  deleteTask,
  getTasks,
  toggleTask,
  updateTask,
} from "../controllers/taskController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.route("/").get(getTasks).post(createTask);
router.delete("/clear/completed", clearCompletedTasks);
router.patch("/:id/toggle", toggleTask);
router.route("/:id").put(updateTask).delete(deleteTask);

export default router;
