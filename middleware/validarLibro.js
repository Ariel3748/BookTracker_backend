const librosSchema = require('../schemas/libro.schema')

const validarLibro = (req,res,next) =>{
    const {error} = librosSchema.validate(req.body)
    if(error){
        return res.status(500).json(error.details[0].message)
    }
    next()

}

module.exports = validarLibro