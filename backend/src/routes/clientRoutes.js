import express from "express";

import {
  createClientController,
  deleteClientController,
  getClientByIdController,
  listClientsController,
  updateClientController
} from "../controllers/clientController.js";

const router = express.Router();

router.get("/", listClientsController);

router.get("/:id", getClientByIdController);

router.post("/", createClientController);

router.put("/:id", updateClientController);

router.delete("/:id", deleteClientController);

export default router;