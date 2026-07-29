const usuarioSchema = require('../schemas/usuario.schema')

const validarUsuario = (req,res,next) =>{
    console.log("LLego a validar usuario")
     const { error } = usuarioSchema.validate(req.body)
    // abortEarly: false -> devuelve TODOS los errores juntos, no solo el primero

    if (error) {
        const mensajes = error.details.map(e => e.message)
        console.log(mensajes)
        return res.status(400).json({ errores: mensajes })
    }
    console.log("Paso validarUsuario")
    next()

}

module.exports = {validarUsuario}