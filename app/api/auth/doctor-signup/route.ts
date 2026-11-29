import bcrypt from "bcrypt";
import DoctorModel from "@/models/Doctors";
import UserModel from "@/models/User";
import dbConnect from "@/lib/dbConnect";
import { NextRequest, NextResponse } from "next/server";
import DoctorValidation from "@/validations/DoctorValidation";

interface DoctorSignupData {
  fullname: string;
  email: string;
  password: string;
  specialization: string;
  gender: "Male" | "Female";
  experience: number;
  hospital: string;
  consultationFee: number;
  address: string;
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const body = await request.json();

    const { error, value } = DoctorValidation(body as DoctorSignupData);

    if (error) {
      console.log("Joi Validation Error:", error.details);

      return NextResponse.json(
        {
          message: "Bad request",
          error: error.details,
        },
        { status: 400 }
      );
    }

    const {
      fullname,
      email,
      password,
      specialization,
      gender,
      experience,
      hospital,
      consultationFee,
      address,
    } = value as DoctorSignupData;

    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        { message: "Email already exists" },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await UserModel.create({
      fullname,
      email,
      password: hashedPassword,
      role: "Doctor",
    });

    await DoctorModel.create({
      User: user._id,
      specialization,
      gender,
      experience,
      hospital,
      consultationFee,
      address,
    });

    return NextResponse.json(
      { message: "Doctor registered successfully" },
      { status: 201 }
    );

  } catch (err: unknown) {
    console.error(err);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
