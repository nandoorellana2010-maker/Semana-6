const { DataTypes } = require('sequelize')
const sequelize = require('../db/connection')

const Producto = sequelize.define('Producto', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING
    },
    descripcion: {
        type: DataTypes.STRING
    },
    precio: {
        type: DataTypes.DOUBLE,
        allowNull: false,
        defaultValue: 0
    },
    estado: {
        type: DataTypes.ENUM('Disponible', 'No disponible'),
        defaultValue: 'Disponible'
    },
    categoria: {
        type: DataTypes.STRING
    },
    url_fotografia: {
        type: DataTypes.STRING
    },
}, {
    tableName: 'Producto',
    timestamps: false
})

module.exports = Producto