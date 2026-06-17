const {Router} = require('express')
const router = Router()
const usuarioController = require('../controller/usuariosController')
const {validarUsuario} = require('../middleware/validarUsuario')
const validarUserExists = require('../middleware/validarUserExists')
const verificarToken = require('../middleware/verificarToken')
const validarNickNameYemailNoExiste = require('../middleware/validarNickNameYemailNoExiste')



router.get('/',usuarioController.getUsuarios)
router.get('/:id',validarUserExists,usuarioController.obtenerUsuarioxId)  //Validar que existe el usuario ✔
router.post('/',validarUsuario,validarNickNameYemailNoExiste,usuarioController.crearUsuario) //Validar el usuario, validar que no exista (mail y nick) ✔
router.put('/',usuarioController.editarUsuario) //Validar al usuario, que exista y que 
router.delete('/:id',usuarioController.eliminarUsuario)
router.get('/inicio', verificarToken, usuarioController.getLibrosDeUsuario)


module.exports = router
