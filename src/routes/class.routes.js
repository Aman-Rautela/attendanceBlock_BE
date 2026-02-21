import express from 'express';
import { createClass, getAllClasses, getClassById, deleteClass } from '../controllers/class.controller.js';

const router = express.Router();

router.post('/', createClass);
router.get('/', getAllClasses);
router.get('/:id', getClassById);
router.delete('/:id', deleteClass);

export default router;