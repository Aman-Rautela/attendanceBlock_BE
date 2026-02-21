import pool from "../config/db.js";

export const createSubject = async (req, res) => {
  const { subject_name, teacher_id, class_id } = req.body;

  try {
    const result = await pool.query(
        `INSERT INTO subject (subject_name, teacher_id, class_id)
        VALUES($1, $2, $3)
        RETURNING *`
        [subject_name, teacher_id, class_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({error: error.message});
  }
};
