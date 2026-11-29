import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import dbConnect from "@/lib/dbConnect";
import AppointmentModel from "@/models/Appointment";
import PaymentModel from "@/models/Payment";

const stripeSecretKey = process.env.Stripe_secret_key 
const WebhookSecret = process.env.Stripe_webhook_secret as string

if (!stripeSecretKey || !WebhookSecret) {
    throw new Error("Stripe environment variables are missing");
}

const stripe = new Stripe(stripeSecretKey)

export async function POST(request : NextRequest) {
    const body = await request.text()
    const sig = request.headers.get('stripe-signature')
    if (!sig) {
    return NextResponse.json(
        { message: "Missing Stripe signature" },
        { status: 400 }
    );
}
    let event : Stripe.Event
    try{
        event = stripe.webhooks.constructEvent(
            body,
            sig ,
            WebhookSecret
        )

    } catch(err : unknown){
        console.log(err)
        return NextResponse.json({message : "Webhook error"} , {status : 400})
    }

        if(event.type === "checkout.session.completed"){
            try{
                const session = event.data.object
                const appointmentId = session.metadata?.appointmentId
                const patientId = session.metadata?.patientId

                if (!appointmentId || !patientId || session.amount_total === null ||
                typeof session.payment_intent !== "string") {
                return NextResponse.json(
                    { message: "Invalid checkout session data" },
                    { status: 400 }
                );
            }

                await dbConnect()

                const appointment = await AppointmentModel.findById(appointmentId)
                if (!appointment) {
                return NextResponse.json(
                    { message: "Appointment not found" },
                    { status: 404 }
                );
            }

            const existingPayment =
                await PaymentModel.findOne({
                    Appointment: appointmentId,
                    paymentStatus: "Paid"
                })

            if (existingPayment) {
                console.log("Payment already exists")
                return NextResponse.json({message : "Payment already paid"} , {status : 200})
            }

             await PaymentModel.create({

                Appointment: appointmentId,

                Patient: patientId,

                Doctor : appointment.Doctor,

                amount: session.amount_total / 100,

                paymentMethod: "Card",

                transactionId: session.payment_intent,

                paymentStatus: "Paid"
            })

            console.log("Payment saved successfully")

        }
        catch(err : unknown){
            console.error(err)
            return NextResponse.json({message : "Internal server error"}  , {status:500})
        }

    }

    return NextResponse.json(
        { received: true },
        { status: 200 }
    );
}