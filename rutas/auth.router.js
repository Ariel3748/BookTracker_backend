const {Router} = require('express')
const authController = require('../controller/authController') 
const router = Router()
const validarUserExists = require('../middleware/validarUserExists')
const verificarToken = require('../middleware/verificarToken')

router.post('/login',authController.login) //Validar que exista usuario con middleware(pero sin decirle que no existe un usuario)
router.get('/me', verificarToken, authController.me)
router.post('/logout', authController.logout)


module.exports = router