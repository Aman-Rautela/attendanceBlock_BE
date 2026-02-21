# 🎓 Attendance Block – Backend

Backend service for the Attendance Block system.

Built using Node.js, Express, PostgreSQL, JWT Authentication and Blockchain-based verification for secure and tamper-proof attendance records.

---

## 🚀 Tech Stack
- Node.js
- Express.js
- PostgreSQL
- JWT Authentication
- bcrypt
- Blockchain Hash 

---

## 🔐 Features
- Student & Teacher Authentication
- JWT-based Route Protection
- Role-based Access Control
- Attendance Session Creation
- Attendance Marking
- Subject-wise Attendance Tracking
- Blockchain Hash Storage for Integrity
- Secure Password Hashing

---

## 🗄 Database Tables
- student
- teacher
- subject
- class_section
- attendance_session
- attendance_record

---

## ⚙️ Setup Instructions

1. Install dependencies
npm install

2. Create a .env file with:
PORT=5000
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret

3. Start the server
npm start

---

## 🛡 Security
- Passwords hashed using bcrypt
- JWT protected routes
- Role-based middleware
- Blockchain transaction hash stored for tamper-proof verification

---

## 👨‍💻 Author
Aman Rautela

