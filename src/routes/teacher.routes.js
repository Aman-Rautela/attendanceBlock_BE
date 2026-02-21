import express from 'express';
import { createTeacher } from '../controllers/teacher.controller.js';

const router = express.Router();

router.post('/', createTeacher);

export default router;