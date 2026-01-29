const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('library_db', 'root', 'Invaders_24', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false // Matikan log SQL agar terminal bersih
});

module.exports = sequelize;