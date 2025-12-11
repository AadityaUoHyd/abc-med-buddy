import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department", required: true },
    qualifications: { type: String, required: true },
    experienceYears: { type: Number, required: true, min: 0 },
    phone: { type: String, required: true }, // Add validation in app if needed (e.g., regex)
    age: { type: Number, required: true, min: 18 }, // Assume adult doctors; adjust as needed
    address: { type: String, required: true },
    gender: { type: String, enum: ["Male", "Female", "Other"] }, // Optional enum for consistency
    bloodGroup: { 
      type: String, 
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] // Optional enum
    },
    availableDays: [
      {
        type: String,
        enum: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
      },
    ],
    availableTimes: { type: String }, // e.g., "09:00-17:00"
    appointments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Appointment",
      },
    ],
    bio: { type: String },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

// Indexes for common queries
doctorSchema.index({ user: 1 }); // Unique per user (one-to-one)
doctorSchema.index({ department: 1 }); // Fast depts -> doctors
doctorSchema.index({ availableDays: 1 }); // For scheduling queries

// Post-save middleware to update department doctor count
doctorSchema.post("save", async function(doc) {
  const Department = mongoose.model("Department");
  await Department.updateDoctorCount(doc.department);
});

// Post-remove middleware to update department doctor count
doctorSchema.post("remove", async function(doc) {
  const Department = mongoose.model("Department");
  await Department.updateDoctorCount(doc.department);
});

const Doctor = mongoose.model("Doctor", doctorSchema);
export default Doctor;