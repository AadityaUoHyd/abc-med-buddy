import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Department name is required"],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Department description is required"],
      trim: true,
    },
    totalDoctors: {
      type: Number,
      default: 0,  // will get added when doctors will be added to db
      min: 0,
    },
    headOfDepartment: {
      type: String,
      required: [true, "Head of department is required"],
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Department location is required"],
      trim: true,
    },
    deptContactNumber: {
      type: String,
      required: [true, "Department contact number is required"],
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for unique name
departmentSchema.index({ name: 1 });

// Static method to update totalDoctors count
departmentSchema.statics.updateDoctorCount = async function(departmentId) {
  const Doctor = mongoose.model("Doctor");
  const count = await Doctor.countDocuments({ 
    department: departmentId, 
    // user: { $exists: true } // Only count doctors with valid user references
  });
  await this.findByIdAndUpdate(departmentId, { totalDoctors: count });
};

const Department = mongoose.model("Department", departmentSchema);

export default Department;