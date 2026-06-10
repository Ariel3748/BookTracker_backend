const Joi = require('joi')

const libroSchema = Joi.object({
    title: Joi.string().min(2).max(25).required().messages({
        "string.base": "El titulo debe ser texto",
        "string.empty": "El titulo es obligatorio",
        "string.min": "El titulo debe tener al menos 2 caracteres",
        "any.required": "El titulo es obligatorio"
    }),

    author: Joi.string().min(2).max(25).required().messages({
        "string.base": "El autor debe ser texto",
        "string.empty": "El autor es obligatorio",
        "string.min": "El autor debe tener al menos 2 caracteres",
        "any.required": "El autor es obligatorio"
    }),

    rating: Joi.number().min(0).max(5).precision(2).required().multiple(0.5).messages({
        "number.base": "La valoracion debe ser numero",
        "number.empty": "La valoracion es obligatoria",
        "number.min": "La valoracion debe ser de al menos 0",
        "number.max": "La valoracion debe ser maximo de 5",
        "number.multiple": "El rating debe ser múltiplo de 0.5 (ej: 0, 0.5, 1, 1.5, 2...)",
        "any.required": "La valoracion es obligatoria"
    }),

    categoriaId: Joi.number().min(0).required()



}) 

module.exports = libroSchema