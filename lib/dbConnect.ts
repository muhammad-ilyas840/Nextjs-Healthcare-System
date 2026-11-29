import mongoose from "mongoose";

const dbConnect = async (): Promise<void> => {
  const mongoUrl = process.env.Mongodb_url;

  if (!mongoUrl) {
    throw new Error("Mongodb_url is not defined in environment variables");
  }

  await mongoose.connect(mongoUrl);
};

export default dbConnect;
