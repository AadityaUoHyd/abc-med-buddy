import { asyncHandler } from "../utils/asyncHandler.js";
import Department from "../models/department.model.js";
import { deptData } from "../utils/departmentData.js";
import Doctor from "../models/doctor.model.js";
import User from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import { doctorsData } from "../utils/doctorsData.js";

// @desc    Create a new department
// @route   POST /api/v1/admin/departments
// @access  Private/Admin
export const createDepartment = asyncHandler(async (req, res) => {
  const { name, description, headOfDepartment, location, deptContactNumber } = req.body;

  // Check if department already exists
  const existingDept = await Department.findOne({ name });
  if (existingDept) {
    return res.status(400).json({
      success: false,
      message: "Department with this name already exists",
    });
  }

  const department = await Department.create({
    name,
    description,
    headOfDepartment,
    location,
    deptContactNumber,
  });

  res.status(201).json({
    success: true,
    message: "Department created successfully",
    data: department,
  });
});

// @desc    Get all departments
// @route   GET /api/v1/admin/departments
// @access  Private/Admin
export const getAllDepartments = asyncHandler(async (req, res) => {
  const departments = await Department.find({ isActive: true }).sort({ name: 1 });

  res.status(200).json({
    success: true,
    message: "Departments retrieved successfully",
    data: departments,
  });
});

// @desc    Get single department with doctors
// @route   GET /api/v1/admin/departments/:id
// @access  Private/Admin
export const getDepartmentById = asyncHandler(async (req, res) => {
  const department = await Department.findById(req.params.id);

  if (!department) {
    return res.status(404).json({
      success: false,
      message: "Department not found",
    });
  }

  // Get doctors for this department
  const doctors = await Doctor.find({ department: req.params.id })
    .populate({
      path: 'user',
      select: 'fullName email'
    });

  const departmentWithDoctors = {
    ...department.toObject(),
    doctors
  };

  res.status(200).json({
    success: true,
    message: "Department retrieved successfully",
    data: departmentWithDoctors,
  });
});

// @desc    Update department
// @route   PUT /api/v1/admin/departments/:id
// @access  Private/Admin
export const updateDepartment = asyncHandler(async (req, res) => {
  const { name, description, headOfDepartment, location, deptContactNumber, isActive } = req.body;

  let department = await Department.findById(req.params.id);

  if (!department) {
    return res.status(404).json({
      success: false,
      message: "Department not found",
    });
  }

  // Check if name is being changed and if new name already exists
  if (name && name !== department.name) {
    const existingDept = await Department.findOne({ name });
    if (existingDept) {
      return res.status(400).json({
        success: false,
        message: "Department with this name already exists",
      });
    }
  }

  department = await Department.findByIdAndUpdate(
    req.params.id,
    {
      name,
      description,
      headOfDepartment,
      location,
      deptContactNumber,
      isActive,
    },
    { new: true, runValidators: true }
  );

  res.status(200).json({
    success: true,
    message: "Department updated successfully",
    data: department,
  });
});

// @desc    Delete department (soft delete - set isActive to false)
// @route   DELETE /api/v1/admin/departments/:id
// @access  Private/Admin
export const deleteDepartment = asyncHandler(async (req, res) => {
  const department = await Department.findById(req.params.id);

  if (!department) {
    return res.status(404).json({
      success: false,
      message: "Department not found",
    });
  }

  // Check if department has doctors
  const doctorCount = await Doctor.countDocuments({ department: req.params.id });
  if (doctorCount > 0) {
    return res.status(400).json({
      success: false,
      message: "Cannot delete department with associated doctors",
    });
  }

  // Soft delete
  department.isActive = false;
  await department.save();

  res.status(200).json({
    success: true,
    message: "Department deleted successfully",
  });
});

// @desc    Seed departments with initial data
// @route   POST /api/v1/admin/departments/seed
// @access  Private/Admin
export const seedDepartments = asyncHandler(async (req, res) => {
  try {
    // Clear existing departments
    await Department.deleteMany({});
    
    // Insert new departments
    const seededDepartments = await Department.insertMany(deptData);

    res.status(201).json({
      success: true,
      message: "Departments seeded successfully",
      count: seededDepartments.length,
      data: seededDepartments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error seeding departments",
      error: error.message,
    });
  }
});

// @desc    Seed doctors with initial data
// @route   POST /api/v1/admin/doctors/seed
// @access  Private/Admin
export const seedDoctors = asyncHandler(async (req, res) => {
  try {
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

    res.status(201).json({
      success: true,
      message: "Doctors seeded successfully",
      count: seededDoctors.length,
      data: seededDoctors,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error seeding doctors",
      error: error.message,
    });
  }
});

// @desc    Get departments for public view (no auth required)
// @route   GET /api/v1/departments
// @access  Public
export const getPublicDepartments = asyncHandler(async (req, res) => {
  const departments = await Department.find({ isActive: true })
    .select("name description headOfDepartment location deptContactNumber")
    .sort({ name: 1 });

  res.status(200).json({
    success: true,
    message: "Departments retrieved successfully",
    data: departments,
  });
});
