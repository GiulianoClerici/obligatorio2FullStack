import Joi from "joi";

const registerSchema = Joi.object({
    username: Joi.string()
        .min(2)
        .max(50)
        .required()
        .messages({
            "string.empty": "El nombre de usuario es obligatorio",
            "string.min": "El nombre de usuario debe tener al menos {#limit} caracteres",
            "string.max": "El nombre de usuario debe tener como máximo {#limit} caracteres",
            "any.required": "Debes ingresar un nombre de usuario"
        }),

    email: Joi.string()
        .email({ tlds: { allow: false } })
        .min(2)
        .max(50)
        .required()
        .messages({
            "string.empty": "El correo electrónico es obligatorio",
            "string.email": "Debes ingresar un correo electrónico válido",
            "string.min": "El correo electrónico debe tener al menos {#limit} caracteres",
            "string.max": "El correo electrónico debe tener como máximo {#limit} caracteres",
            "any.required": "Debes ingresar un correo electrónico"
        }),

    password: Joi.string()
        .min(6)
        .required()
        .messages({
            "string.empty": "La contraseña es obligatoria",
            "string.min": "La contraseña debe tener al menos {#limit} caracteres",
            "any.required": "Debes ingresar una contraseña"
        }),

    confirmPassword: Joi.string()
        .valid(Joi.ref("password"))
        .required()
        .messages({
            "any.only": "Las contraseñas no coinciden",
            "string.empty": "Debes repetir la contraseña",
            "any.required": "Debes confirmar la contraseña"
        }),
    fotoPerfil: Joi.string().optional()
});

export default registerSchema;