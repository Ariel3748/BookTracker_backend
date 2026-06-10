const {libros} = require('../models')

const validarLibroExists = async (req,res,next) =>{
    try {
    const idLibro = req.body
    const foundLibro = await libros.findByPk(id)

    if(!foundLibro){
        return res.status(400).json({error: "Usuario no encontrado"}            
        )
    }
    req.foundLibro = foundlibro
    next()
    } catch (error) {
        console.error(error)
        return res.status(500).json(error)    
    }
}

module.exports = validarLibroExists