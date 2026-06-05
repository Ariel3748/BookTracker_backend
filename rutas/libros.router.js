const {Router} = require('express')
const validarLibro = require('../middleware/validarLibro')
const librosController = require('../controller/librosController')

const router = Router()


router.get('/',librosController.getLibros)
router.get('/:id',librosController.obtenerUnLibro)
router.get('/category/:idCategoria',librosController.obtenerLibrosxCategoria)
router.post('/', validarLibro,librosController.crearLibro)
router.put('/:id',validarLibro,librosController.editarLibro)
router.delete('/:id',librosController.deleteLibro)
router.post('/userLibro',librosController.agregarLibroAUsuario) //Validar usuario q existe, validar libro q existe


module.exports = router