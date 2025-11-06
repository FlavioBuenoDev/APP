const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Professional = require('./Professional');

const WorkSchedule = sequelize.define('WorkSchedule', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  professionalId: { type: DataTypes.INTEGER, references: { model: Professional, key: 'id' } },
  dayOfWeek: { type: DataTypes.INTEGER, allowNull: false }, // 0=Domingo, 6=Sábado
  startTime: { type: DataTypes.TIME, allowNull: false },
  endTime: { type: DataTypes.TIME, allowNull: false },
}, { timestamps: false });

Professional.hasMany(WorkSchedule, { foreignKey: 'professionalId' });
WorkSchedule.belongsTo(Professional, { foreignKey: 'professionalId' });

module.exports = WorkSchedule;
