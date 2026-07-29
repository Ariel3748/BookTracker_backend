const {Router} = require('express')
const router = require('./libros.router')
const categoriaController = require('../controller/categoriasController')

router.get('/',categoriaController.getCategorias)
router.delete('/:id',categoriaController.deleteCategoria)
router.post('/',categoriaController.createCategoria)

module.exports = router