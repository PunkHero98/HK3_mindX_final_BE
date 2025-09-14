import express from "express";
import teacherController from "../controllers/teacher.controller.js";
const router = express.Router();

router.get("/getAll", teacherController.getAllTeachers);
router.post("/create", teacherController.createNewTeacher);

export default router;
