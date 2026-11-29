import mongoose, { Schema, Model } from "mongoose";

type UserRole = "Patient" | "Doctor";

interface User {
  fullname: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<User>(
  {
    fullname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["Patient", "Doctor"],
      required: true,
    },
  },
  { timestamps: true }
);

const UserModel: Model<User> =
  (mongoose.models.Users as Model<User>) ||
  mongoose.model<User>("Users", UserSchema);

export default UserModel;