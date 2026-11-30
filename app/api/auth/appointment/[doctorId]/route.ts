import dbConnect from "@/lib/dbConnect";
import PatientModel from "@/models/Patients";
import DoctorModel from "@/models/Doctors";
import AppointmentValiation from "@/validations/AppointmentValidation"
import AppointmentModel from "@/models/Appointment";
import { ensureAuthenticated } from "@/lib/Auth";
import { NextRequest, NextResponse } from "next/server";

interface AppointmentRequestData {
  reason: string;
  appointmentDate: string;
}

interface RouteContext {
  params: Promise<{
    doctorId: string;
  }>;
}

export async function POST(request : NextRequest, { params } : RouteContext) {
    try {
        const { doctorId } = await params;
        await dbConnect();
        const body = await request.json()
        const {error , value} = AppointmentValiation(body)
        if(error){
            return NextResponse.json({message : "Bad request",
                error : error.details
            } , {status : 400})
        }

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
                { message: "Only patients can book appointments" },
                { status: 403 }
            );
        }

        const doctor = await DoctorModel.findById(doctorId);
        if (!doctor) {
            return NextResponse.json(
                { message: "Doctor not found" },
                { status: 404 }
            );
        }

        const patient = await PatientModel.findOne({
            User: user.id
        });
        if (!patient) {
            return NextResponse.json(
                { message: "Patient profile not found" },
                { status: 404 }
            );
        }

        const { reason, appointmentDate } = value as AppointmentRequestData;
        if (!reason || !appointmentDate) {
            return NextResponse.json(
                { message: "Reason and appointment date are required" },
                { status: 400 }
            );
        }

        const existingAppointment = await AppointmentModel.findOne({
            appointmentDate: new Date(appointmentDate),
            Doctor: doctor._id,
            status: { $in: ["Pending", "Confirmed", "Completed"] }
        });

        if(existingAppointment){
            return NextResponse.json({message : "Doctor has already an appointment at this time"},
                {status : 409}
            )
        }

        const appointment = await AppointmentModel.create({
            Patient: patient._id,
            Doctor: doctor._id,
            reason,
            appointmentDate,
            status : "Pending"
        });

        return NextResponse.json(
            {message: "Appointment booked successfully",appointment},
            { status: 201 }
        );
    } catch (err: unknown) {
        console.log(err);
        if (
            typeof err === "object" &&
            err !== null &&
            "code" in err &&
            err.code === 11000
        ) {
            return NextResponse.json(
                { message: "Doctor has already an appointment at this time" },
                { status: 409 }
            );
        }
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}