// models/Teacher.js
import mongoose from "mongoose";
const { Schema } = mongoose;

const degreeSchema = new Schema(
  {
    type: { type: String, required: true }, // renamed from `type`
    school: { type: String, required: true },
    major: { type: String, required: true },
    year: { type: Number, required: true },
    isGraduated: { type: Boolean, default: true },
  },
  { _id: true }
);

const teacherSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    code: {
      type: String,
      required: true,
      unique: true,
      match: [/^\d{10}$/, "Mã giáo viên phải gồm 10 chữ số"],
      trim: true,
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    teacherPositionsId: [
      { type: Schema.Types.ObjectId, ref: "TeacherPosition" },
    ],
    degrees: [degreeSchema],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// explicit unique index
// teacherSchema.index({ code: 1 }, { unique: true });

// optional virtuals for nicer population
teacherSchema.virtual("user", {
  ref: "User",
  localField: "userId",
  foreignField: "_id",
  justOne: true,
});
teacherSchema.virtual("positions", {
  ref: "TeacherPosition",
  localField: "teacherPositionsId",
  foreignField: "_id",
  justOne: false,
});

const Teacher = mongoose.model("Teacher", teacherSchema);
export default Teacher;
