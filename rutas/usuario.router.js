const {Router} = require('express')
const router = Router()
const usuarioController = require('../controller/usuariosController')
const {validarUsuario} = require('../middleware/validarUsuario')


router.get('/',usuarioController.getUsuarios)
router.get('/:id',usuarioController.obtenerUsuarioxId)  //Validar que existe el usuario
router.post('/',validarUsuario,usuarioController.crearUsuario) //Validar el usuario, validar que no exista (mail y nick)
router.put('/',usuarioController.editarUsuario) //Validar al usuario, que exista y que 
router.delete('/:id',usuarioController.eliminarUsuario)
router.get('/:id/libros', usuarioController.getLibrosDeUsuario)


module.exports = router
