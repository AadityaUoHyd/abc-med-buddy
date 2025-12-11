import mongoose from "mongoose";
const connectDb = async () => {
  try {
    const dbconnection = await mongoose.connect(process.env.MONGO_URI);
    console.log(
      `\nDatabase connected !!\n`
    );
  } catch (error) {
    console.log("MONGODB connection FAILED ", error);
    process.exit(1);
  }
};

export default connectDb;
