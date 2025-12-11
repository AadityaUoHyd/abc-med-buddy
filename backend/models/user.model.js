import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      minLength: 3,
      maxLength: 30,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      select: false, // Hide by default in queries
    },
    profileImage: {
      public_id: { type: String, default: "" },
      url: { type: String, default: "" },
    },
    role: {
      type: String,
      enum: ["patient", "doctor", "admin"],
      default: "patient",
    },
    // Additional fields for admin profile
    phone: { type: String },
    age: { type: String },
    gender: { 
      type: String, 
      enum: ["Male", "Female", "Other"] 
    },
    bloodGroup: { 
      type: String, 
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] 
    },
    address: { type: String },
    resetPasswordToken: { type: String, select: false }, // Hide sensitive
    resetPasswordExpire: Date,
  },
  { timestamps: true }
);

// Index for fast email lookups (auto-created by unique, but explicit for clarity)
userSchema.index({ email: 1 });

const User = mongoose.model("User", userSchema);
export default User;