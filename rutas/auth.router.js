const {Router} = require('express')
const authController = require('../controller/authController') 
const router = Router()
const validarUserExists = require('../middleware/validarUserExists')

router.post('/login',validarUserExists,authController.login) //Validar que exista usuario con middleware(pero sin decirle que no existe un usuario)

module.exports = router