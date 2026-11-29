import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function proxy(request : NextRequest) {

    const role = request.cookies.get("role")?.value;
    const token = request.cookies.get("token")?.value;
    const pathname = request.nextUrl.pathname;
    const Jwt_secret = process.env.Jwt_secret

    // Check token if it exists
    let isValidToken = false;

    if (token && Jwt_secret) {
        try {
            jwt.verify(token, Jwt_secret);
            isValidToken = true;
        } catch (error) {
            isValidToken = false;
        }
    }


    // If token is expired/invalid, remove cookies
    if (token && !isValidToken) {

        const response = NextResponse.redirect(
            new URL("/Login", request.url)
        );

        response.cookies.delete("token");
        response.cookies.delete("role");

        return response;
    }


    // Homepage
    // Send already logged-in users to their dashboard
    if (pathname === "/") {

    if (isValidToken && role === "Patient") {
        return NextResponse.redirect(
            new URL("/patientdashboard", request.url)
        );
    }

    if (isValidToken && role === "Doctor") {
        return NextResponse.redirect(
            new URL("/doctordashboard", request.url)
        );
    }

    return NextResponse.next();
}

    // Logged-in Patient shouldn't visit auth pages
    if (isValidToken && role === "Patient") {

        if (
            pathname === "/Login" ||
            pathname === "/PatientSignup" ||
            pathname === "/DoctorSignup" ||
            pathname === "/DoctorAppointments" ||
            pathname === "/doctordashboard" ||
            pathname === "/DoctorProfile" ||
            pathname === "/EditDoctor" ||
            pathname === "/paymentrecord"
        ) {
            return NextResponse.redirect(
                new URL("/patientdashboard", request.url)
            );
        }
    }


    // Logged-in Doctor shouldn't visit auth pages
    if (isValidToken && role === "Doctor") {

        if (
            pathname === "/Login" ||
            pathname === "/PatientSignup" ||
            pathname === "/DoctorSignup" ||
            pathname === "/EditPatient" ||
            pathname === "/BookAppointment" ||
            pathname === "/DoctorSignup" ||
            pathname === "/getpatientpayment" ||
            pathname === "/PatientAppointments" ||
            pathname === "/patientdashboard" ||
            pathname === "/PatientProfile" 

        ) {
            return NextResponse.redirect(
                new URL("/doctordashboard", request.url)
            );
        }
    }


    // Patient dashboard protection
    if (pathname.startsWith("/patientdashboard")) {

        if (!isValidToken || role !== "Patient") {
            return NextResponse.redirect(
                new URL("/unauthorized", request.url)
            );
        }
    }


    // Doctor dashboard protection
    if (pathname.startsWith("/doctordashboard")) {

        if (!isValidToken || role !== "Doctor") {
            return NextResponse.redirect(
                new URL("/unauthorized", request.url)
            );
        }
    }


    return NextResponse.next();
}


export const config = {
    matcher: [
        "/",
        "/Login",
        "/PatientSignup",
        "/DoctorSignup",

        // Patient-restricted pages
        "/DoctorAppointments",
        "/doctordashboard",
        "/DoctorProfile",
        "/EditDoctor",
        "/paymentrecord/:path*",

        // Doctor-restricted pages
        "/EditPatient",
        "/BookAppointment/:path*",
        "/getpatientpayment/:path*",
        "/PatientAppointments",
        "/patientdashboard",
        "/PatientProfile",

        // Dashboard nested routes
        "/patientdashboard/:path*",
        "/doctordashboard/:path*"
    ]
};