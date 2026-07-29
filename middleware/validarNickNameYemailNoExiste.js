const { Op, where } = require('sequelize');
const {usuario} = require('../models')

const validarUserNotExists = async (req, res, next) => {
  try {
    console.log("LLEgo al segundo middleware")
    const { email, nickname } = req.body;

    const foundUser = await usuario.findOne({
      where: {
        [Op.or]: [{ email }, { nickname }]
      }
    });

    if (foundUser) {
      return res.status(400).json({ error: "El email o nick ya están en uso" });
    }
    console.log("Paso del segundo middleware")
    next();
  } catch (error) {
    console.error(error);
    return res.status(500).json(error);
  }
};


module.exports = validarUserNotExists