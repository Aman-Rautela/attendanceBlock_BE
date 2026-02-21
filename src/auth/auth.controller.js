// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import pool from "../config/db.js";

// const generateToken = (payload) => {
//   return jwt.sign(payload, process.env.JWT_SECRET, {
//     expiresIn: "1d",
//   });
// };

// // ================= REGISTER =================
// export const register = async (req, res) => {
//   console.log("REGISTER BODY:", req.body);

//   try {
//     const body = req.body ?? {};
//     const { role, name, roll_no, email, password, class_id } = body;

//     if (!role || !name || !password) {
//       return res.status(400).json({ error: "Missing required fields" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);
//     let user;

//     if (role === "student") {
//       if (!roll_no || !class_id) {
//         return res.status(400).json({ error: "Student data incomplete" });
//       }

//       const result = await pool.query(
//         `INSERT INTO student (name, roll_no, password, class_id)
//          VALUES ($1, $2, $3, $4)
//          RETURNING student_id, name`,
//         [name, roll_no, hashedPassword, class_id],
//       );

//       user = { id: result.rows[0].student_id, role };
//     } else if (role === "teacher") {
//       if (!email) {
//         return res.status(400).json({ error: "Email required" });
//       }

//       const result = await pool.query(
//         `INSERT INTO teacher (name, email, password)
//          VALUES ($1, $2, $3)
//          RETURNING teacher_id, name`,
//         [name, email, hashedPassword],
//       );

//       user = { id: result.rows[0].teacher_id, role };
//     } else {
//       return res.status(400).json({ error: "Invalid role" });
//     }

//     const token = generateToken(user);
//     return res.status(201).json({ token, user });
//   } catch (error) {
//     return res.status(500).json({ error: error.message });
//   }
// };

// // ================= LOGIN =================
// export const login = async (req, res) => {
//   try {
//     const body = req.body ?? {};
//     const { role, roll_no, email, password } = body;

//     if (!role || !password) {
//       return res.status(400).json({ error: "Role and password required" });
//     }

//     let result;

//     if (role === "student") {
//       if (!roll_no) {
//         return res.status(400).json({ error: "Roll number required" });
//       }

//       result = await pool.query(`SELECT * FROM student WHERE roll_no = $1`, [
//         roll_no,
//       ]);
//     } else if (role === "teacher") {
//       if (!email) {
//         return res.status(400).json({ error: "Email required" });
//       }

//       result = await pool.query(`SELECT * FROM teacher WHERE email = $1`, [
//         email,
//       ]);
//     } else {
//       return res.status(400).json({ error: "Invalid role" });
//     }

//     if (result.rows.length === 0) {
//       return res.status(401).json({ error: "User not found" });
//     }

//     const user = result.rows[0];
//     const valid = await bcrypt.compare(password, user.password);

//     if (!valid) {
//       return res.status(401).json({ error: "Invalid credentials" });
//     }

//     const token = generateToken({
//       id: user.student_id || user.teacher_id,
//       role,
//     });

//     return res.json({ token });
//   } catch (error) {
//     return res.status(500).json({ error: error.message });
//   }
// };













import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";

const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
};

// ================= REGISTER =================
export const register = async (req, res) => {
  console.log("=== REGISTER DEBUG ===");
  console.log("req.body:", req.body);
  console.log("req.headers:", req.headers);
  console.log("Content-Type:", req.get('Content-Type'));
  console.log("=====================");

  try {
    const body = req.body ?? {};
    const { role, name, roll_no, email, password, class_id } = body;
    
    console.log("Destructured values:", { role, name, roll_no, email, password, class_id });

    if (!role || !name || !password) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    let user;

    if (role === "student") {
      if (!roll_no || !class_id) {
        return res.status(400).json({ error: "Student data incomplete" });
      }

      const result = await pool.query(
        `INSERT INTO student (name, roll_no, password, class_id)
         VALUES ($1, $2, $3, $4)
         RETURNING student_id, name`,
        [name, roll_no, hashedPassword, class_id],
      );

      user = { id: result.rows[0].student_id, role };
    } else if (role === "teacher") {
      if (!email) {
        return res.status(400).json({ error: "Email required" });
      }

      const result = await pool.query(
        `INSERT INTO teacher (name, email, password)
         VALUES ($1, $2, $3)
         RETURNING teacher_id, name`,
        [name, email, hashedPassword],
      );

      user = { id: result.rows[0].teacher_id, role };
    } else {
      return res.status(400).json({ error: "Invalid role" });
    }

    const token = generateToken(user);
    return res.status(201).json({ token, user });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({ error: error.message });
  }
};

// ================= LOGIN =================
export const login = async (req, res) => {
  console.log("=== LOGIN DEBUG ===");
  console.log("req.body:", req.body);
  console.log("==================");

  try {
    const body = req.body ?? {};
    const { role, roll_no, email, password } = body;

    if (!role || !password) {
      return res.status(400).json({ error: "Role and password required" });
    }

    let result;

    if (role === "student") {
      if (!roll_no) {
        return res.status(400).json({ error: "Roll number required" });
      }

      result = await pool.query(`SELECT * FROM student WHERE roll_no = $1`, [
        roll_no,
      ]);
    } else if (role === "teacher") {
      if (!email) {
        return res.status(400).json({ error: "Email required" });
      }

      result = await pool.query(`SELECT * FROM teacher WHERE email = $1`, [
        email,
      ]);
    } else {
      return res.status(400).json({ error: "Invalid role" });
    }

    if (result.rows.length === 0) {
      return res.status(401).json({ error: "User not found" });
    }

    const user = result.rows[0];
    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = generateToken({
      id: user.student_id || user.teacher_id,
      role,
    });

    return res.json({ token });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ error: error.message });
  }
};