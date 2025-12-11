# ABC MED BUDDY FRONTEND

#📋 Overview
'ABC Med Buddy' is a robust, scalable backend API for a modern hospital management system. Built with Node.js, Express.js, and MongoDB, it handles user authentication, doctor profiles, department management, and appointment scheduling. Designed for healthcare providers, it supports roles like admins, doctors, and patients, ensuring secure data handling and efficient workflows.

## Key Features
User Authentication & Roles: JWT-based auth for patients, doctors, and admins.
Doctor Management: Profiles with qualifications, availability, and department assignments.
Department Handling: Centralized dept info with doctor counts and contacts.
Appointment System: Booking, scheduling, and notifications (expandable).
Admin Dashboard: User/doctor oversight, permissions, and data seeding.
Security: Password hashing (bcrypt), CORS, input validation.
Scalability: Mongoose ODM for MongoDB, modular routes.

## 🛠 Tech Stack

## Runtime: Node.js (v18+)
Framework: Express.js
Database: MongoDB (with Mongoose)
Auth: JWT, bcryptjs
Middleware: CORS, body-parser, cookie-parser
Environment: dotenv for config
Testing: (Add Jest/Supertest as needed)

## 🚀 Quick Start
Prerequisites
Node.js ≥ 18
MongoDB (local or Atlas)
Git

## Installation

Clone the repo:Bashgit clone https://github.com/yourusername/abc-medbuddy-backend.git
cd abc-medbuddy-backend
Install dependencies:Bashnpm install
Set up environment variables:
Create .env file in root:textPORT=8000
MONGODB_URI=mongodb://localhost:27017/abcmedbuddy  # Or your Atlas URI
JWT_SECRET=your_jwt_secret_here
FRONTEND_API=http://localhost:3000  # Your frontend URL
Seed initial data (runs on startup):
Default Admin: admin@abcmedbuddy.com / Admin#123
(Doctors/Depts: Uncomment in index.js if needed)

## Run the server:Bashnpm startServer runs on http://localhost:8000.

API Endpoints









































MethodEndpointDescriptionAuth RequiredPOST/api/user/registerRegister new patientNoPOST/api/user/loginUser login (JWT)NoGET/api/doctor/profileGet doctor detailsYes (Doctor)GET/api/departmentList departmentsNoPOST/api/admin/doctorsCreate doctor (admin only)Yes (Admin)
Base URL: http://localhost:8000/api
For full docs, see Postman Collection or run npm run docs.
📁 Project Structure
textabc-medbuddy-backend/
├── src/
│   ├── db/          # MongoDB connection
│   ├── models/      # Mongoose schemas (User, Doctor, Department, Admin)
│   ├── routes/      # Express routes (user, doctor, admin, department)
│   ├── utils/       # Helpers (error.js, data seeds)
│   └── middleware/  # Auth, validation (if added)
├── utils/           # Seed data (doctorsData.js, deptData.js)
├── .env             # Environment vars
├── index.js         # Entry point
└── package.json
🔒 Security

Password Hashing: bcryptjs (10 salt rounds).
JWT: Signed tokens for sessions.
CORS: Configured for frontend only.
Validation: Schema-level with Mongoose.
Rate Limiting: Add express-rate-limit for production.

🧪 Testing
Bashnpm test  # Run tests (setup Jest if needed)
📈 Deployment

Heroku/Vercel: Push to Git, set env vars.
Docker: See Dockerfile (add if needed):dockerfileFROM node:18
WORKDIR /app
COPY . .
RUN npm install
CMD ["npm", "start"]
MongoDB: Use Atlas for cloud.

🤝 Contributing

Fork the repo.
Create a feature branch (git checkout -b feature/amazing-feature).
Commit changes (git commit -m 'Add amazing feature').
Push to branch (git push origin feature/amazing-feature).
Open a Pull Request.

Guidelines

Follow ESLint (run npm run lint).
Write tests for new features.
Update README for changes.

📄 License
MIT License - see LICENSE file.
🙏 Acknowledgments

Inspired by hospital management systems.
Icons: Heroicons / Font Awesome.
Thanks to xAI for Grok assistance!