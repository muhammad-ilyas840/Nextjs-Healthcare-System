
import mongoose, { Schema, Model, Types } from "mongoose";

type AppointmentStatus =
  | "Pending"
  | "Confirmed"
  | "Cancelled"
  | "Completed";

interface Appointment {
  Patient: Types.ObjectId;
  Doctor: Types.ObjectId;
  reason: string;
  appointmentDate: Date;
  status: AppointmentStatus;
  createdAt: Date;
  updatedAt: Date;
}

const AppointmentSchema = new Schema<Appointment>(
  {
    Patient: {
      type: Schema.Types.ObjectId,
      ref: "Patients",
      required: true,
    },

    Doctor: {
      type: Schema.Types.ObjectId,
      ref: "Doctors",
      required: true,
    },

    reason: {
      type: String,
      required: true,
    },

    appointmentDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled", "Completed"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

const AppointmentModel: Model<Appointment> =
  (mongoose.models.Appointments as Model<Appointment>) ||
  mongoose.model<Appointment>("Appointments", AppointmentSchema);

export default AppointmentModel;
