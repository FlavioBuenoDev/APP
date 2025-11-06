const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');
const Professional = require('./Professional');
const Service = require('./Service');

const Appointment = sequelize.define('Appointment', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId: { type: DataTypes.INTEGER, references: { model: User, key: 'id' } },
  professionalId: { type: DataTypes.INTEGER, references: { model: Professional, key: 'id' } },
  serviceId: { type: DataTypes.INTEGER, references: { model: Service, key: 'id' } },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  time: { type: DataTypes.TIME, allowNull: false },
  status: { type: DataTypes.ENUM('confirmado', 'cancelado', 'concluido'), defaultValue: 'confirmado' },
}, { timestamps: true });

User.hasMany(Appointment, { foreignKey: 'userId' });
Professional.hasMany(Appointment, { foreignKey: 'professionalId' });
Service.hasMany(Appointment, { foreignKey: 'serviceId' });
Appointment.belongsTo(User, { foreignKey: 'userId' });
Appointment.belongsTo(Professional, { foreignKey: 'professionalId' });
Appointment.belongsTo(Service, { foreignKey: 'serviceId' });

module.exports = Appointment;
