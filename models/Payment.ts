import mongoose, { Schema, Model, Types } from "mongoose";

type PaymentStatus = "Pending" | "Paid" | "Failed";

interface Payment {
  Patient: Types.ObjectId;
  Doctor: Types.ObjectId;
  Appointment: Types.ObjectId;
  amount?: number;
  paymentMethod?: string;
  transactionId?: string;
  paymentStatus: PaymentStatus;
  createdAt: Date;
  updatedAt: Date;
}

const PaymentSchema = new Schema<Payment>(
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

    Appointment: {
      type: Schema.Types.ObjectId,
      ref: "Appointments",
      required: true,
    },

    amount: Number,

    paymentMethod: String,

    transactionId: String,

    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

const PaymentModel: Model<Payment> =
  (mongoose.models.Payments as Model<Payment>) ||
  mongoose.model<Payment>("Payments", PaymentSchema);

export default PaymentModel;
