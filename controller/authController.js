const {usuario} = require('../models')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const login = async (req,res) =>{

    const {user,password} = req.body
    try {

        const userEnDB = await usuario.findOne({ //Agregar verificacion q exista un solo usuario x mail
            where:{
                email:user
            }
        })
        const loginCorrecto = await bcrypt.compare(password,userEnDB.password)
        if (!loginCorrecto) {
            return res.status(401).json({ message: 'Credenciales invalidas' })
        }
         const token = jwt.sign(
            { id: userEnDB.id, nickname: userEnDB.nickname },  // payload, lo que guardás dentro del token
            process.env.JWT_SECRET,                             // clave secreta
            { expiresIn: process.env.JWT_EXPIRES_IN }          // expiración
        )
        res.cookie('token', token, {
            httpOnly: true,   // JS del frontend NO puede leerla, solo el navegador
            secure: process.env.NODE_ENV === 'production',     // solo se manda por HTTPS
            sameSite: 'strict' // protección contra CSRF
        })
        res.status(200).json({ message: 'Login exitoso' })
    } catch (error) {
        console.error(error)
        res.status(500).json(error)
    }

}


module.exports = { login }