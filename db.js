const { Sequelize } = require('sequelize');
const { db_name, db_username, db_password, db_host, db_port } = require('./config');

module.exports = new Sequelize(
    db_name,
    db_username,
    db_password,
    {
        dialect: 'postgres',
        host: db_host,
        port: db_port
    }
);