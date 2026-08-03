import express from "express";

import {
  createProjectController,
  deleteProjectController,
  getProjectByIdController,
  listProjectsController,
  updateProjectController
} from "../controllers/projectController.js";

const router = express.Router();

router.get("/", listProjectsController);

router.get("/:id", getProjectByIdController);

router.post("/", createProjectController);

router.put("/:id", updateProjectController);

router.delete("/:id", deleteProjectController);

export default router;