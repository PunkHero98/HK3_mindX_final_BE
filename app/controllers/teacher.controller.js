import teacherModel from "../models/teacher.model.js";
import positionModel from "../models/position.model.js";
import userModel from "../models/user.model.js";
const TeacherController = {
  async getAllTeachers(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const totalCount = await teacherModel.countDocuments();
      const totalPages = Math.ceil(totalCount / limit);
      const teachers = await teacherModel
        .find({})
        .populate({
          path: "userId",
          select: "-__v",
        })
        .populate({
          path: "teacherPositionsId",
          select: "-__v",
        })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean();

      res.status(200).json({
        success: true,
        totalPages,
        data: teachers,
        totalCount,
        total: teachers.length,
      });
    } catch (error) {
      console.error("❌ Error in getAllTeachers:", error);
      res.status(500).json({
        success: false,
        message: "Error fetching teachers",
        error: error.message,
        stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
      });
    }
  },
  async createNewTeacher(req, res) {
    try {
      const { userId } = req.body;
      const code = Math.floor(1000000000 + Math.random() * 9000000000);
      console.log(req.body);
      const { _id: newUserId } = await userModel.create(userId);
      console.log(newUserId);
      const newTeacher = new teacherModel({
        ...req.body,
        userId: newUserId,
        code: code.toString(),
      });
      await newTeacher.save();
      console.log(newTeacher);
      res.status(201).json({
        success: true,
        message: "Teacher created successfully",
        data: newTeacher,
      });
    } catch (error) {
      console.error("❌ Error in createNewTeacher:", error);
      res.status(500).json({
        success: false,
        message: "Error creating teacher",
        error: error.message,
        stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
      });
    }
  },
};

export default TeacherController;
