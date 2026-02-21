import pool from "../config/db.js";
import crypto from "crypto";

const generateHash = (
  block_index,
  student_id,
  session_id,
  status,
  marked_at,
  previous_hash,
) => {
  const data =
    block_index + student_id + session_id + status + marked_at + previous_hash;

  return crypto.createHash("sha256").update(data).digest("hex");
};

const getLastBlock = async () => {
  const result = await pool.query(`
        SELECT block_index, hash 
        FROM attendance_record
        ORDER BY block_index DESC
        LIMIT 1
      `);
  if (result.rows.length === 0) {
    return {
      block_index: 0,
      hash: "GENESIS_HASH",
    };
  }
  return result.rows[0];
};

export const createSessionService = async (subject_id, session_date) => {
  const result = await pool.query(
    `INSERT INTO attendance_session (subject_id, session_date)
        VALUES($1, $2)
        RETURNING *`,[subject_id, session_date],
  );
  return result.rows[0];
};

export const markAttendanceService = async (session_id, student_id, status) => {
  const previousBlock = await getLastBlock();
  const newBlock = previousBlock.block_index + 1;
  const marked_at = Date.now();
  const previous_hash = previousBlock.hash;

  const hash = generateHash(
    newBlock,
    student_id,
    session_id,
    status,
    marked_at,
    previous_hash,

  );

  const result = await pool.query(
    `INSERT INTO attendance_record (session_id, student_id, status, marked_at,            block_index, previous_hash, hash)
        VALUES($1, $2, $3, to_timestamp($4/1000.0), $5, $6, $7)
        RETURNING *`,[
      session_id,
      student_id,
      status,
      marked_at,
      newBlock,
      previous_hash,
      hash
    ],
  );
  return result.rows[0];
};

export const getStudentAttendanceService = async (student_id) => {
  const result = await pool.query(
    `SELECT s.student_name, a.session_date, r.status
        FROM attendance_record r
        JOIN attendance_session a ON r.session_id = a.session_id
        JOIN subject s ON a.subject_id = s.subject_id
        WHERE r.student_id = $1`,[student_id]
  );
  return result.rows;
};

export const verifyBlockChain = async () => {
  const result = await pool.query(`   
      SELECT * FROM 
      attendance_record ORDER BY block_index ASC
      `);

  const chain = result.rows;

  if (chain.length === 0) {
    return {
      valid: true,
      message: "Empty BLockChain",
    };
  }

  for (let i = 1; i < chain.length; i++) {
    const current = chain[i];
    const prev = chain[ i - 1];

    const recalculatedHash = generateHash(
      current.block_index,
      current.student_id,
      current.session_id,
      current.status,
      new Date(current.marked_at).getTime(),
      current.previous_hash,
    );

    if(recalculatedHash !== current.hash){
      return{
        valid: false,
        message: `Block ${current.block_index} got tempered`
      }
    }

    if(current.previous_hash !== prev.hash){
      return{
        valid: false,
        message: `Chain got broken at index: ${current.block_index}`
      };
    }
  }

  return{
    valid: true,
    message:`Blockchain is valid !!`
  };
};
