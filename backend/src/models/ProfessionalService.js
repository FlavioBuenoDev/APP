const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Professional = require('./Professional');
const Service = require('./Service');

const ProfessionalService = sequelize.define('ProfessionalService', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  professionalId: { type: DataTypes.INTEGER, references: { model: Professional, key: 'id' } },
  serviceId: { type: DataTypes.INTEGER, references: { model: Service, key: 'id' } },
}, { timestamps: false });

Professional.belongsToMany(Service, { through: ProfessionalService, foreignKey: 'professionalId' });
Service.belongsToMany(Professional, { through: ProfessionalService, foreignKey: 'serviceId' });

module.exports = ProfessionalService;
