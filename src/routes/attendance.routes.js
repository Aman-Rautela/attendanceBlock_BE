import express from "express";
import {
  createSession,
  markAttendance,
  getStudentAttendance,
  verifyBlockchain
} from "../controllers/attendance.controller.js";

import { authenticate, isTeacher } from "../auth/auth.middleware.js";
const router = express.Router();


router.post('/session', authenticate, isTeacher, createSession);
router.post('/mark', authenticate, isTeacher, markAttendance);
router.get('/student/:id',authenticate,(req, res, next) => {
  if(req.user.role === 'student' && req.user.id !== req.params.id){
    return res.status(403).json({error: 'Access Denied'})
  }
  next();
}, getStudentAttendance);
router.get('/verify', authenticate, isTeacher, verifyBlockchain)

export default router;
