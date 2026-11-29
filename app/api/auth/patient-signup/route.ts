import bcrypt from 'bcrypt'
import PatientModel from '@/models/Patients'
import UserModel from '@/models/User'
import dbConnect from "@/lib/dbConnect";
import { NextRequest, NextResponse } from "next/server";
import PatientValidation from '@/validations/PatientValidation';

interface PatientSignupData{
    fullname : string,
    email : string,
    password : string,
    age : number,
    gender : "Male" | "Female",
    bloodgroup : string,
    address : string
}

export async function POST(request : NextRequest) {
    try {
        await dbConnect()

        const body = await request.json()
        const {error , value} = PatientValidation(body as PatientSignupData)
        if (error) {
            console.log("Joi Validation Error:", error.details);
            return NextResponse.json(
                {
                    message: "Bad request",
                    error: error.details[0].message
                },
                {
                    status: 400
                }
            );
        }

        const {fullname , email , password , age , gender , bloodgroup , address} = value as PatientSignupData
        const existingUser = await UserModel.findOne({email})
        if (existingUser) {
            return NextResponse.json({ message: "Email already exists" }, { status: 409 });
        }
        const hashedPassword = await bcrypt.hash(password , 10)

         const user = await UserModel.create({
            fullname,
            email,
            password: hashedPassword,
            role: "Patient"
    });

    await PatientModel.create({
      User: user._id,
      age,
      gender,
      bloodgroup,
      address
    });
    return NextResponse.json({ message: "Patient registered successfully" }, { status: 201 });

    } catch (err : unknown) {
      console.error(err)
      return NextResponse.json(
      { message: "Internal server error"}, 
      { status: 500 }
    );
    }
}