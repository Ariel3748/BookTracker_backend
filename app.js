require('dotenv').config()
const express = require('express')
const app = express()
const PORT = 3000
const db = require('./models')
const { where } = require('sequelize')
const librosRouter = require('./rutas/libros.router')
const usuariosRouter = require('./rutas/usuario.router')
const authRouter = require('./rutas/auth.router')
const categoriasRouter = require('./rutas/categorias.router')
const cookieParser = require('cookie-parser')
const cors = require('cors')

app.use(cors({
    origin: process.env.FORONTEND_URL || 'http://localhost:5173',
    credentials: true 
}))
app.use(cookieParser())
app.use(express.json())

//Rutas
app.use('/categorias',categoriasRouter)
app.use('/libros',librosRouter)
app.use('/usuarios',usuariosRouter)
app.use('/auth',authRouter)



app.listen(PORT,async ()=>{
    try {
        await db.sequelize.sync()
        console.log("Conexion exitosa")
    } catch (error) {
        console.error('Error al conectar/sincronizar la base de datos:', error)
    }

})
