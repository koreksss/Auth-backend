import Joi from "joi";
import AppError from "../utils/appError.js";

const registerSchema = Joi.object({   // описывает ожидаемое тело запроса для регистрации
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
});
const loginSchema = Joi.object({     // идентична по структуре с registerSchema
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
});

export function validate(schema) {   //экспортируется универсальная функция validate
    return (req, res, next) => {
        const { error } = schema.validate(req.body);
        if (error) {
            return next(new AppError(error.details[0].message, 400));
        }
        next();
    };
}

export { registerSchema, loginSchema};