import Joi from "joi";

interface UserData {
  fullname: string;
  email: string;
  password: string;
  role: "Patient" | "Doctor";
}

const UserValidation = (data: UserData) => {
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

    role: Joi.string()
      .valid("Patient", "Doctor")
      .required(),
  });

  return schema.validate(data);
};

export default UserValidation;
