import { ensureAuthenticated } from "@/lib/Auth"
import { NextRequest, NextResponse } from "next/server"
import DoctorModel from "@/models/Doctors"
import dbConnect from "@/lib/dbConnect"

export async function PUT(request : NextRequest) {
    try {
        await dbConnect()

        const token = request.cookies.get("token")?.value
        const user = ensureAuthenticated(token)
        const body = await request.json()
        if(!user){
            return NextResponse.json({message : "User not authorized"} , {status : 403})
        }

        if(user.role !== "Doctor"){
            return NextResponse.json({message : "Unauthorzied || Access denied"},
                {status : 401}
            )
        }

        const doctor = await DoctorModel.findOneAndUpdate(
            {User : user.id},
            body,
            {new : true}
        )
        if(!doctor){
            return NextResponse.json({message : "Doctor profile not found"} , {status : 404})
        }

        return NextResponse.json({message : "Doctor profile updated successfully"} , {status : 200})

    } catch (err : unknown) {
        console.log(err)
        return NextResponse.json({message : "Internal server error"} , {status : 500})
    }
}