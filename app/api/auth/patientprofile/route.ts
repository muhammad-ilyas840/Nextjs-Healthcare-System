import { ensureAuthenticated } from "@/lib/Auth";
import dbConnect from "@/lib/dbConnect";
import { NextRequest, NextResponse } from "next/server";
import PatientModel from "@/models/Patients";
import "@/models/User";

export async function GET(request : NextRequest) {
    try {
        await dbConnect();

        const token = request.cookies.get("token")?.value;

        const user = ensureAuthenticated(token);

        if (!user) {
            return NextResponse.json(
                { message: "User not authorized" },
                { status: 401 }
            );
        }

        if (user.role !== "Patient") {
            return NextResponse.json(
                { message: "Access denied" },
                { status: 403 }
            );
        }

        const patient = await PatientModel.findOne({ User: user.id })
            .populate("User", "fullname email");

        if (!patient) {
            return NextResponse.json(
                { message: "Patient not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(patient, { status: 200 });

    } catch (err : unknown) {
        console.log(err);

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}