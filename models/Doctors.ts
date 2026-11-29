import mongoose, { Schema, Model, Types } from "mongoose";

interface Doctor {
  User: Types.ObjectId;
  specialization: string;
  gender: "Male" | "Female";
  experience: number;
  hospital: string;
  consultationFee: number;
  address: string;
  createdAt: Date;
  updatedAt: Date;
}

const DoctorSchema = new Schema<Doctor>(
  {
    User: {
      type: Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },

    specialization: {
      type: String,
      required: true,
    },

    gender: {
      type: String,
      enum: ["Male", "Female"],
      required: true,
    },

    experience: {
      type: Number,
      required: true,
    },

    hospital: {
      type: String,
      required: true,
    },

    consultationFee: {
      type: Number,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const DoctorModel: Model<Doctor> =
  (mongoose.models.Doctors as Model<Doctor>) ||
  mongoose.model<Doctor>("Doctors", DoctorSchema);

export default DoctorModel;
