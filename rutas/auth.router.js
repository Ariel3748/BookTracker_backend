const {Router} = require('express')
const authController = require('../controller/authController') 
const router = Router()

router.post('/login',authController.login) //Validar que exista usuario con middleware(pero sin decirle que no existe un usuario)

module.exports = router