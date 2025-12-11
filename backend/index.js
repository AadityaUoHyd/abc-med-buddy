import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import cors from "cors";
import User from "./models/user.model.js";
import Admin from "./models/admin.model.js";
import bcryptjs from "bcryptjs";
import connectDb from "./db/conn.js";
import { error } from "./utils/error.js";
import userRouter from "./routes/user.routes.js";
import adminRouter from "./routes/admin.routes.js";
import doctorRouter from "./routes/doctor.routes.js";
import departmentRouter from "./routes/department.routes.js";
import Department from "./models/department.model.js";
import Doctor from "./models/doctor.model.js";
import { deptData } from "./utils/departmentData.js";
import { doctorsData } from "./utils/doctorsData.js";
import "dotenv/config";

const app = express();
const port = process.env.PORT || 8000;

// handling uncaught error
process.on("uncaughtException", (err) => {
  console.log("Shut down server due to :", err.message);
});

const corsOptions = {
  // origin: "https://hospital-web-frontend.vercel.app",
  origin: process.env.FRONTEND_API,
  credentials: true,
};

// Seed default admin function
const seedDefaultAdmin = async () => {
  try {
    const defaultAdminEmail = "admin@abcmedbuddy.com";
    const defaultAdminPassword = "Admin#123";
    const defaultAdminName = "DefaultAdmin";

    // Check if admin user already exists
    const existingAdmin = await User.findOne({
      email: defaultAdminEmail,
      role: "admin",
    });

    if (existingAdmin) {
      console.log("🔄 Removing existing default admin...");
      // Delete associated admin profile
      await Admin.findOneAndDelete({ user: existingAdmin._id });
      // Delete user
      await User.findByIdAndDelete(existingAdmin._id);
      console.log("✅ Old admin removed");
    }

    // Hash password
    const hashedPassword = await bcryptjs.hash(defaultAdminPassword, 10);

    // Create new admin user
    const newAdminUser = await User.create({
      fullName: defaultAdminName,
      email: defaultAdminEmail,
      password: hashedPassword,
      role: "admin",
      profileImage: {
        public_id: "",
        url: "",
      },
    });

    console.log("✅ Admin user created:", newAdminUser.email);

    // Create admin profile
    await Admin.create({
      user: newAdminUser._id,
      phone: 0,
      age: 0,
      address: "Not Set",
      gender: "Not Set",
      position: "System Administrator",
      permissions: ["all"],
    });

    console.log("✅ Admin profile created");
    console.log("━".repeat(50));
    console.log("🎉 Default Admin Created Successfully!");
    console.log("━".repeat(50));
    console.log(`📧 Email: ${defaultAdminEmail}`);
    console.log(`🔐 Password: ${defaultAdminPassword}`);
    console.log("━".repeat(50));
  } catch (error) {
    console.error("❌ Error seeding admin:", error.message);
  }
};

// Seed departments function
const seedDepartments = async () => {
  try {
    console.log("🔄 Seeding departments...");
    
    // Clear existing departments
    await Department.deleteMany({});
    
    // Insert new departments
    const seededDepartments = await Department.insertMany(deptData);
    
    console.log(`✅ Departments seeded successfully: ${seededDepartments.length} departments`);
    console.log("━".repeat(50));
  } catch (error) {
    console.error("❌ Error seeding departments:", error.message);
  }
};

// Seed doctors function
const seedDoctors = async () => {
  try {
    console.log("🔄 Seeding doctors...");
    
    // Get all departments to map names to ObjectIds
    const departments = await Department.find({});
    const deptMap = {};
    departments.forEach(dept => {
      deptMap[dept.name] = dept._id;
    });

    // Clear existing doctors and their users
    const existingDoctors = await Doctor.find({});
    const userIds = existingDoctors.map(doc => doc.user);
    await Doctor.deleteMany({});
    if (userIds.length > 0) {
      await User.deleteMany({ _id: { $in: userIds } });
    }

    // Create users and doctors
    const seededDoctors = [];
    
    for (const doctorData of doctorsData) {
      // Hash password
      const hashedPassword = await bcryptjs.hash(doctorData.password, 10);
      
      // Create user
      const user = await User.create({
        fullName: doctorData.fullName,
        email: doctorData.email,
        password: hashedPassword,
        role: "doctor",
        profileImage: {
          public_id: "",
          url: ""
        }
      });

      // Get department ObjectId
      const departmentId = deptMap[doctorData.department];
      if (!departmentId) {
        console.warn(`Department "${doctorData.department}" not found for doctor ${doctorData.fullName}`);
        continue;
      }

      // Create doctor
      const doctor = await Doctor.create({
        user: user._id,
        department: departmentId,
        qualifications: doctorData.qualifications,
        experienceYears: doctorData.experienceYears,
        phone: doctorData.phone,
        age: doctorData.age,
        address: doctorData.address,
        gender: doctorData.gender,
        bloodGroup: doctorData.bloodGroup,
        availableDays: doctorData.availableDays,
        availableTimes: doctorData.availableTimes,
        bio: doctorData.bio,
        description: doctorData.description,
      });

      seededDoctors.push(doctor);
    }

    console.log(`✅ Doctors seeded successfully: ${seededDoctors.length} doctors`);
    console.log("━".repeat(50));
  } catch (error) {
    console.error("❌ Error seeding doctors:", error.message);
  }
};


// middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(express.static("public"));

app.use(error);

// routes
app.use("/api/user", userRouter);
app.use("/api/doctor", doctorRouter);
app.use("/api/admin", adminRouter);
app.use("/api/v1", departmentRouter);

connectDb()
  .then(async () => {
	  
	//await seedDefaultAdmin();
	//await seedDepartments();
	//await seedDoctors();
	  
    app.listen(port, () => {
      console.log("Server connected on port : ", port);
    });
  })
  .catch((error) => {
    console.log("Server Error : ", error);
  });
