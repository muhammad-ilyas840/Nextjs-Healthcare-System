import Joi from "joi";

interface LoginData {
  email: string;
  password: string;
}

const LoginValidation = (data: LoginData) => {
  const schema = Joi.object({
    email: Joi.string()
      .email()
      .required(),

    password: Joi.string()
      .required(),
  });

  return schema.validate(data);
};

export default LoginValidation;
