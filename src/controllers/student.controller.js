import pool from "../config/db.js";

export const createStudent = async (req, res) => {
  const { name, roll_no, wallet_address, class_id } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO student (name, roll_no, wallet_address, class_id)
      VALUES($1, $2, $3, $4)
      RETURNING *`,
      [name, roll_no, wallet_address, class_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({error: error.message})
  }
};

export const getStudents = async(_req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM student`);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({error: error.message});
  }
}
