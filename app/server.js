import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import router from "./routes/index.js";
import cors from "cors";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3030;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

connectDB();

router(app);

app.listen(PORT, console.log(`Server is running on port ${PORT}`));
