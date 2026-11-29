import mongoose , {Schema , Model , Types} from "mongoose";

interface PatientData{
    User : Types.ObjectId,
    age : number,
    gender : "Male" | "Female",
    bloodgroup : string,
    address : string,
    createdAt: Date,
    updatedAt: Date
}

const PatientSchema = new Schema<PatientData>(
    {
        User: {
            type: Schema.Types.ObjectId,
            ref: "Users",
            required: true,
        },

        age: {
            type: Number,
            required: true,
        },

        gender: {
            type: String,
            enum: ["Male", "Female"],
            required: true,
        },

        bloodgroup: {
            type: String,
            required: true,
        },

        address: {
            type: String,
            required: true,
        },
    },
    { timestamps: true }
);

const PatientModel : Model<PatientData> =  (mongoose.models.Patients as Model<PatientData>) ||
    mongoose.model<PatientData>("Patients", PatientSchema);

export default PatientModel