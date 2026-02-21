import express from "express";
import cors from "cors";

const app = express();

app.use(cors());

// Fix for Hoppscotch empty Content-Type
app.use((req, res, next) => {
  if (req.headers['content-type'] === '' && req.headers['content-length'] > 0) {
    req.headers['content-type'] = 'application/json';
  }
  next();
});

app.use(express.json());

// Routes
import studentRoutes from "./routes/student.routes.js";
import teacherRoutes from "./routes/teacher.routes.js";
import subjectRoutes from "./routes/subject.routes.js";
import attendanceRoutes from "./routes/attendance.routes.js";
import authRoutes from "./auth/auth.routes.js";
import classRoutes from "./routes/class.routes.js";  // Add this

app.use('/api/auth', authRoutes);
app.use('/api/classes', classRoutes);  // Add this
app.use("/api/students", studentRoutes);
app.use("/api/teachers", teacherRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/attendance", attendanceRoutes);

export default app;