import {
  createSessionService,
  markAttendanceService,
  getStudentAttendanceService,
} from "../services/attendance.service.js";
import { verifyBlockChain } from "../services/attendance.service.js";

export const verifyBlockchain = async (req, res) => {
  try {
    const result = await verifyBlockChain();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createSession = async (req, res) => {
  const { subject_id, session_date } = req.body;
  try {
    const session = await createSessionService(subject_id, session_date);
    res.status(200).json(session);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const markAttendance = async (req, res) => {
  const { session_id, student_id, status } = req.body;

  try {
    const record = await markAttendanceService(session_id, student_id, status);
    res.status(200).json(record);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getStudentAttendance = async (req, res) => {
  try {
    const data = await getStudentAttendanceService(req.params.id);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
