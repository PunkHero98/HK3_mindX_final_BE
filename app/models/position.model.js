// models/TeacherPosition.js
import mongoose from "mongoose";
const { Schema } = mongoose;

const TeacherPositionSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, trim: true },
    des: { type: String, required: true, trim: true }, // was "des"
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const TeacherPosition = mongoose.model(
  "TeacherPosition",
  TeacherPositionSchema
);
export default TeacherPosition;
