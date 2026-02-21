import pool from "../config/db.js";

export const createClass = async (req, res) => {
  try {
    const { class_name, section, academic_year } = req.body;

    if (!class_name || !section) {
      return res.status(400).json({ error: "Class name and section required" });
    }

    const result = await pool.query(
      `INSERT INTO class_section (class_name, section, academic_year)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [class_name, section, academic_year || null]
    );

    return res.status(201).json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getAllClasses = async (req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM class_section ORDER BY class_id`);
    return res.json(result.rows);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getClassById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`SELECT * FROM class_section WHERE class_id = $1`, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Class not found" });
    }
    
    return res.json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const deleteClass = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `DELETE FROM class_section WHERE class_id = $1 RETURNING *`,
      [id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Class not found" });
    }
    
    return res.json({ message: "Class deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};