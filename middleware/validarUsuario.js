const usuarioSchema = require('../schemas/usuario.schema')

const validarUsuario = (req,res,next) =>{
     const { error } = usuarioSchema.validate(req.body, { abortEarly: false })
    // abortEarly: false -> devuelve TODOS los errores juntos, no solo el primero

    if (error) {
        const mensajes = error.details.map(e => e.message)
        return res.status(400).json({ errores: mensajes })
    }

    next()

}

module.exports = {validarUsuario}