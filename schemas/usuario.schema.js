const Joi = require('joi')

const schemaUsuario = Joi.object({
    nombre: Joi.string()
        .min(2)
        .max(50)
        .required()
        .messages({
            'string.min': 'El nombre debe tener al menos 2 caracteres',
            'string.max': 'El nombre no puede superar los 50 caracteres',
            'any.required': 'El nombre es obligatorio'
        }),

    apellido: Joi.string()
        .min(2)
        .max(50)
        .required()
        .messages({
            'string.min': 'El apellido debe tener al menos 2 caracteres',
            'string.max': 'El apellido no puede superar los 50 caracteres',
            'any.required': 'El apellido es obligatorio'
        }),

    nickname: Joi.string()
        .alphanum()          // solo letras y números, sin espacios
        .min(3)
        .max(30)
        .required()
        .messages({
            'string.alphanum': 'El nickname solo puede contener letras y números',
            'string.min': 'El nickname debe tener al menos 3 caracteres',
            'string.max': 'El nickname no puede superar los 30 caracteres',
            'any.required': 'El nickname es obligatorio'
        }),

    password: Joi.string()
        .min(8)
        .max(100)
        .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
        .required()
        .messages({
            'string.min': 'La contraseña debe tener al menos 8 caracteres',
            'string.pattern.base': 'La contraseña debe tener al menos una mayúscula, una minúscula y un número',
            'any.required': 'La contraseña es obligatoria'
        }),

    email: Joi.string()
        .email({ tlds: { allow: false } })  // false = no valida el dominio (.com, .ar, etc)
        .required()
        .messages({
            'string.email': 'El email no tiene un formato válido',
            'any.required': 'El email es obligatorio'
        })
})


module.exports = schemaUsuario