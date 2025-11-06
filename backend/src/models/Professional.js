const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Professional = sequelize.define('Professional', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  specialty: { type: DataTypes.STRING },
  description: { type: DataTypes.STRING },
}, { timestamps: true });

module.exports = Professional;
