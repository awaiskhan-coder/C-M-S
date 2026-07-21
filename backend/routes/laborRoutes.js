import express from "express";
import { createLabor, getLabor,deleteLabor,updateLabor } from "../controllers/laborController.js";

const router = express.Router();

router.post("/", createLabor);
router.get("/", getLabor);
router.delete("/:id", deleteLabor);
router.put("/:id", updateLabor);
export default router;