import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs"; // Essential import
import LoginValidation from "@/validations/LoginValidation";

interface LoginData{
  email : string,
  password : string
}

export async function POST(request : NextRequest) {
  try {
    await dbConnect();
    
    // In Next.js App Router, extract body using request.json()
    const body = await request.json()
    const {error , value} = LoginValidation(body as LoginData)
     if (error) {
                return NextResponse.json(
                    {
                        message: "Bad request",
                        error: error.details
                    },
                    {
                        status: 400
                    }
                );
            }

    const { email, password } = value as LoginData

    const user = await UserModel.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { message: "Invalid email or password", success: false },
        { status: 401 }
      );
    }

    const isPassEqual = await bcrypt.compare(password, user.password);
    if (!isPassEqual) {
      return NextResponse.json(
        { message: "Invalid email or password", success: false },
        { status: 401 }
      );
    }

    const secret = process.env.Jwt_secret;

    if (!secret) {
      throw new Error("Jwt_secret is not defined");
    }

    const token = jwt.sign(
      { role: user.role, id: user._id },
      secret, // Clean capitalized environmental variable
      { expiresIn: "1d" }
    );

    const response = NextResponse.json({
      message: "Logged in successfully",
      success: true,
      token,
      fullname: user.fullname,
      role: user.role,
    },
    { status: 200 }
  );
  response.cookies.set("role", user.role, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24
  });
  response.cookies.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24
});
  
  return response;
  
  } catch (err : unknown) {
    console.error(err)
    return NextResponse.json({
      message : "Internal server error"
    } , {status : 500})
  }
}
