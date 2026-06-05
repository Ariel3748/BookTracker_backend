const jwt = require('jsonwebtoken')

const verificarToken = (req, res, next) => {
    const token = req.cookies.token
    if (!token) return res.status(401).json({ message: 'No autenticado' })

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.usuario = decoded  // { id: 1, nickname: "juanp" }
    next()
}

module.exports = verificarToken