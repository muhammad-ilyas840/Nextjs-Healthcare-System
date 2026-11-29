import Joi from "joi";

interface PatientData{
    fullname : string,
    email : string,
    password : string,
    age : number,
    gender : "Male" | "Female",
    bloodgroup : string,
    address : string
}

const PatientValidation = (data : PatientData) => {

    const schema = Joi.object({

        fullname: Joi.string()
            .required(),

        email: Joi.string()
            .email()
            .required(),

        password: Joi.string()
            .min(3)
            .max(30)
            .required(),

        age: Joi.number()
            .required(),

        gender: Joi.string()
            .valid("Male", "Female")
            .required(),

        bloodgroup: Joi.string()
            .required(),

        address: Joi.string()
            .required()
    });

    return schema.validate(data);
};

export default PatientValidation;