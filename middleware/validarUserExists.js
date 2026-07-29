const {usuario} = require('../models')

const validarUserExists = async (req,res,next) =>{
    try {
    const {id} = req.params
    const foundUser = await usuario.findByPk(id)

    if(!foundUser){
        return res.status(400).json({error: "Usuario no encontrado"}            
        )
    }
    req.foundUser = foundUser
    next()
    } catch (error) {
        console.error(error)
        return res.status(500).json(error)    
    }
}

module.exports = validarUserExists