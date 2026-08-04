const {Router} = require('express')
const validarLibro = require('../middleware/validarLibro')
const librosController = require('../controller/librosController')
const verificarToken = require('../middleware/verificarToken')
const validarUserExists = require('../middleware/validarUserExists')

const router = Router()


router.get('/',librosController.getLibros)
router.get('/misLibros', librosController.getLibrosDeUsuario)
router.get('/:id',librosController.obtenerUnLibro)
router.get('/category/:idCategoria',librosController.obtenerLibrosxCategoria)
router.post('/', verificarToken,validarLibro,librosController.crearLibro)
router.put('/:id',verificarToken,validarLibro,librosController.editarLibro)
router.delete('/:id',verificarToken,librosController.deleteLibro)
router.post('/userLibro',verificarToken,librosController.agregarLibroAUsuario) //Validar usuario q existe, validar libro q existe



module.exports = router