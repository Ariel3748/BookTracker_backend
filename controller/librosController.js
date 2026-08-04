const { where, Model } = require('sequelize')
const {Libros, usuario} = require('../models')

const getLibros = async (req,res)=>{
    try {
        const libros = await Libros.findAll({
            attributes:["id","title","author","comments","rating", "image"]
        })
        res.status(200).json(libros)
    } catch (error) {
        console.error(error)
        res.status(500).json(error)
    }
}

const getLibrosDeUsuario = async (req, res) =>{
    const {userId} = req.body
    try {
        const librosDeUser = await usuario.findByPk(userId,{
            include : {
                model : Libros,
                through : {attributes : []}
            }
        })
        res.status(200).json(librosDeUser)
    } catch (error) {
        console.error(error)
        res.status(500).json(error)
    }
}

const obtenerUnLibro = async (req,res)=>{
    try {
        const {id} = req.params
        const libro = await Libros.findByPk(id,{
            attributes:["title","author","comments","rating","image"]
        })
        if(!libro){
            res.status(404).json({message:'Libro no encontrado :c'})
        }
        res.status(200).json(libro)
    } catch (error) {
        console.error(error)
        res.status(500).json(error)
    }

}

const editarLibro = async (req,res)=>{
    try {
        const {id} = req.params
        const libro = await Libros.findByPk(id,{
            attributes:["title","author","image","comments","rating","image"]
        })
        const camposaEditar = req.body
        const libroEditado = await Libros.update({
            ...libro,
            ...camposaEditar
        },
        {
            where:{
                id:id
            }
        })
        const libroCargado = await Libros.findByPk(id,{
            attributes:["title","author"]
        })
        res.status(200).json(libroCargado)
    } catch (error) {
        console.error(error)
        res.status(500).json(error)
    }
}

const crearLibro = async (req,res)=>{
    try {
        const {title,author,image,comments,rating,categoriaId} = req.body
        const user = await usuario.findByPk(req.usuario.id)
        console.log(rating)
        const nuevoLibro = await Libros.create({
            title,
            author,
            image,
            comments,
            rating,
            categoriaId
        })
        await user.add(nuevoLibro)
        res.status(200).json(nuevoLibro)
    } catch (error) {
        console.error(error)
        res.status(500).json(error)
    }
}

const deleteLibro = async (req,res) =>{
    try {
       const {id} = req.params
       const user = await usuario.findByPk(req.usuario.id)
       const libroAEliminar = await Libros.findByPk(id)
       const libroEliminado = await user.removeLibro(libroAEliminar)
       res.status(200).json({libroAEliminar,message:"Eliminado exitosamente"})

    } catch (error) {
       console.error(error)
       res.status(500).json(error) 
    }


}

const obtenerLibrosxCategoria = async (req,res) =>{
    try {
        const {idCategoria} = req.params
        console.log(idCategoria)
        const libros = await Libros.findAll({
            where:{
                categoriaId:idCategoria
            },
            attributes:["title","author","image","comments","rating"]
        })
        res.status(200).json(libros)
    } catch(e) {
        console.log(e)
        res.status(500).json(e)
    }
}


const agregarLibroAUsuario = async (req, res) => {
    try {
        const { idUsuario, idLibro } = req.body

        const user = await usuario.findByPk(req.usuario.id)

        const libro = await Libros.findByPk(idLibro)

        await user.addLibro(libro) 

        res.status(200).json({ message: 'Libro agregado a la lista del usuario' })
    } catch (error) {
        console.error(error)
        res.status(500).json(error)
    }
}



module.exports = {
    crearLibro,
    editarLibro,
    obtenerUnLibro,
    getLibros,
    deleteLibro,
    obtenerLibrosxCategoria,
    agregarLibroAUsuario,
    getLibrosDeUsuario
}