import express from "express";
import teacherPositionController from "../controllers/teacherPosition.controller.js";
const router = express.Router();

router.get("/getAll", teacherPositionController.getAllPositions);
router.get("/getCode", teacherPositionController.getPositionWithCode);
router.post("/create", teacherPositionController.createPosition);
export default router;
