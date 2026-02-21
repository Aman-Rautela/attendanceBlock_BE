import express from 'express';
import { createSubject } from '../controllers/subject.controller.js';

const router = express.Router();

router.post('/',createSubject);

export default router;