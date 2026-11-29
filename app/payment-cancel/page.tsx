"use client";

import { useRouter } from "next/navigation";

const PaymentCancel = () => {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">

            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-10 text-center max-w-md w-full">

                <div className="text-6xl mb-5">
                    ❌
                </div>

                <h1 className="text-3xl font-bold text-slate-800">
                    Payment Cancelled
                </h1>

                <p className="text-slate-500 mt-3">
                    Your payment was cancelled. No payment was completed.
                    You can return to your appointments and try again.
                </p>

                <button
                    onClick={() => router.push("/PatientAppointments")}
                    className="mt-7 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                    Back to My Appointments
                </button>

                <button
                    onClick={() => router.push("/patientdashboard")}
                    className="mt-3 w-full bg-slate-200 text-slate-700 py-3 rounded-lg font-semibold hover:bg-slate-300 transition"
                >
                    Go to Dashboard
                </button>

            </div>

        </div>
    );
};

export default PaymentCancel;