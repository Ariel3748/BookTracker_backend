'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('Categoria', [
      { nombreCategoria: 'Terror', createdAt: new Date(), updatedAt: new Date() },
      { nombreCategoria: 'Misterio', createdAt: new Date(), updatedAt: new Date() },
      { nombreCategoria: 'Realista', createdAt: new Date(), updatedAt: new Date() },
      { nombreCategoria: 'Ciencia Ficcion', createdAt: new Date(), updatedAt: new Date() },
      { nombreCategoria: 'Otro', createdAt: new Date(), updatedAt: new Date() }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Categoria', null, {});
  }
};
//npx sequelize db:seed:all