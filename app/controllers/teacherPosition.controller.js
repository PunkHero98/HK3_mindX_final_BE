import TeacherPosition from "../models/position.model.js";
const TeacherPositionController = {
  async getAllPositions(req, res) {
    try {
      const positions = await TeacherPosition.find();
      res.status(200).json({
        success: true,
        data: positions,
        total: positions.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error fetching positions",
        error: error.message,
        stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
      });
    }
  },

  //[POST] /positions/create
  async createPosition(req, res) {
    try {
      const { name, code, des, isActive, isDeleted } = req.body;
      const newPosition = new TeacherPosition({
        name,
        code,
        des,
        isActive,
        isDeleted: isDeleted || false,
      });
      await newPosition.save();
      res.status(201).json({
        success: true,
        data: newPosition,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
        stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
      });
    }
  },

  async getPositionWithCode(req, res) {
    try {
      const position = await TeacherPosition.find({}).select("code name _id");
      res.status(200).json({
        success: true,
        data: position,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error fetching position",
        error: error.message,
        stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
      });
    }
  },
};

export default TeacherPositionController;
