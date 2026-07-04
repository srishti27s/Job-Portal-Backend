import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./utils/db.js";
import userRoutes from "./routes/user.routes.js";
import companyRoutes from "./routes/company.route.js";
import jobRoutes from "./routes/job.routes.js";
import applicationRoutes from "./routes/application.route.js";
const app = express();

app.get("/", (req, res) => {
  return res.status(200).json({
    message: "Hello World",
    timestamp: new Date().toISOString(),
    success: true,
  });
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const corsOptions = {
  origin: "http://localhost:5121",
  credentials: true,
};
app.use(cors(corsOptions));

const PORT = process.env.PORT || 5001;

app.use("/api/users", userRoutes);
app.use("/api/companies", companyRoutes);
app.use("/api/job", jobRoutes);
app.use("/api/application", applicationRoutes);

app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port ${PORT}`);
});
