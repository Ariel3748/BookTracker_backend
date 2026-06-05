const { where } = require('sequelize')
const {usuario} = require('../models')
const bcrypt = require('bcrypt')


const getUsuarios = async (req,res)=>{

    try {
        const usuarios = await usuario.findAll({
            attributes : ["nombre","apellido","nickname"]
        })
        res.status(200).json(usuarios)
    } catch (error) {
        console.error(error)
        res.status(400).json(error)
        
    }

}


const obtenerUsuarioxId = async (req, res) =>{
    try {
        const {id} = req.params
        const user = await usuario.findByPk(id,{
            attributes : ["nombre","apellido","nickname"]
        })
        res.status(200).json(user)
    } catch (error) {
        console.error(error)
        res.status(400).json(error)
    }
}


const crearUsuario = async (req,res) =>{ 
    try {
        const { nombre, apellido, nickname, email, password } = req.body
        const salt = await bcrypt.genSalt(5)
        const hashPswrd = await bcrypt.hash(password,salt)
         const nuevoUsuario = await usuario.create({
            nombre,
            apellido,
            nickname,
            email,
            password: hashPswrd // nunca guardás el texto plano
        })
        const { password: _, ...usuarioSinPassword } = nuevoUsuario.toJSON()
        res.status(200).json(usuarioSinPassword) 
    } catch (error) {
        console.error(error)
        res.status(400).json(error)
    }
}

const editarUsuario = async (req,res) => {
    try {
        const {id} = req.params
        const user = await usuario.findByPk(id,{})
        const camposaEditar = req.body
        const userEditado = await usuario.update({
            ...user,
            ...camposaEditar
        },
        {
        where:{
            id:id
        }
    })
    res.status(200).json(userEditado)
    } catch (error) {
        console.error(error)
        res.status(400).json(error)
    }
}

const eliminarUsuario = async (req,res) =>{
    try {
        const {id} = req.params
        const userAEliminar = await usuario.findByPk(id,{attributes:["nickname"]})
        const userEliminado = await usuario.destroy({
            where:{
                id:id
            }
       }) 
        //Aca deberia eliminar las relaciones que tengo con los libros, tipo la del medio
        res.status(200).json(userAEliminar)
    } catch (error) {
        console.error(error)
        res.status(400).json(error)   
    }
}

const getLibrosDeUsuario = async (req, res) => {
    try {
        const { id } = req.params
        const user = await usuario.findByPk(id, {
            include: [{ model: Libros, through: { attributes: [] } }]
            // through: { attributes: [] } oculta los campos de la tabla intermedia
        })
        res.status(200).json(user.Libros)
    } catch (error) {
        console.error(error)
        res.status(500).json(error)
    }
}


module.exports = {
    eliminarUsuario,
    editarUsuario,
    crearUsuario,
    getUsuarios,
    obtenerUsuarioxId,
    getLibrosDeUsuario
}