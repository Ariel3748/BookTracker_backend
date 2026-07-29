const { where } = require('sequelize')
const {Categoria} = require('../models')
const { message } = require('../schemas/libro.schema')

const getCategorias = async (req,res) => {
    try {
        const categorias = await Categoria.findAll({attributes:["id","nombre"]})
        if(!categorias){
            return res.status(400).json("Error en categorias")
        }
        res.status(200).json(categorias)
    } catch (error) {
        console.log(error)
        res.status(400).json(error)
    }
}

const deleteCategoria = async (req,res) => {
    try {
        const {id} = req.params
        const catEliminada = await Categoria.destroy({where:{id:id}})
        res.status(200).json({message:"categoria eliminada"})
    } catch (error) {
        console.log(error)
        res.status(400).json(error)
    }
}

const createCategoria = async (req,res) =>{
    try {
        const {nombre} = req.body
        const nuevaCategoria = await Categoria.create({nombre})
        res.status(200).json(nuevaCategoria)
    } catch (error) {
        console.log(error)
        res.status(400).json(error) 
    }
}

module.exports={createCategoria,deleteCategoria,getCategorias}