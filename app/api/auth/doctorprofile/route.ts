import { ensureAuthenticated } from "@/lib/Auth";
import dbConnect from "@/lib/dbConnect";
import { NextRequest, NextResponse } from "next/server";
import DoctorModel from "@/models/Doctors";
import "@/models/User";

export async function GET(request : NextRequest) {
    try {
        await dbConnect()
        const token = request.cookies.get("token")?.value
        const user = ensureAuthenticated(token)
        if(!user){
            return NextResponse.json({message : "User not authorized"} ,
            {status : 401})
        }

        const doctor = await DoctorModel.findOne({User : user.id})
        .populate("User" , "fullname email")
        if(!doctor){
            return NextResponse.json({message : "Doctor not found"} , {status : 404})
        }

        return NextResponse.json(doctor , {status : 200})
    } catch (err : unknown) {
        console.error(err);
        return NextResponse.json({message : "Internal server error"} , {status : 500})
    }
}