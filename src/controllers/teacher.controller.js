import pool from "../config/db.js";

export const createTeacher = async(req, res) => {
    const{ name, email, wallet_address } = req.body;
    try {
        const result = await pool.query(
            `INSERT INTO teacher(name, email, wallet_address)
            VALUES( $1, $2, $3 )
            RETURNING *`
            [name, email, wallet_address]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
}