import express from "express";
import {
  createMaterial,
  getMaterials,
  deleteMaterial,
  updateMaterial
} from "../controllers/materialController.js";

const router = express.Router();

router.post("/", createMaterial);
router.get("/", getMaterials);
router.delete("/:id", deleteMaterial);
router.put("/:id", updateMaterial);

export default router;