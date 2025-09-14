import teacherRouter from "./teacher.route.js";
import teacherPositionRouter from "./teacherPosition.route.js";
function router(app) {
  app.use("/teachers", teacherRouter);
  app.use("/positions", teacherPositionRouter);
}

export default router;
