import Joi from "joi";

interface AppointmentData{
    Patient : string,
    Doctor : string,
    reason : string,
    appointmentDate : Date,
    status? : "Pending" | "Confirmed" | "Cancelled" | "Completed"
}

const AppointmentValidation = (data : AppointmentData) => {
    const schema = Joi.object({
        Patient: Joi.string()
            .hex()
            .length(24),
            

        Doctor: Joi.string()
            .hex()
            .length(24),
            

        reason: Joi.string()
            .required(),

        appointmentDate: Joi.date()
            .required(),
        
        status : Joi.string()
        .valid(
            "Pending",
            "Confirmed",
            "Completed",
            "Cancelled"
        )
        .optional()
    });

    return schema.validate(data);
};

export default AppointmentValidation