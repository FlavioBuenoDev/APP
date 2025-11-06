const express = require('express');
const Appointment = require('../models/Appointment');
const Professional = require('../models/Professional');
const WorkSchedule = require('../models/WorkSchedule');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { Op } = require('sequelize');

const router = express.Router();

// Listar agendamentos do usuário
router.get('/user', authenticateToken, async (req, res) => {
  const appointments = await Appointment.findAll({ where: { userId: req.user.id } });
  res.json(appointments);
});

// Listar agendamentos do profissional
router.get('/professional/:id', authenticateToken, async (req, res) => {
  const appointments = await Appointment.findAll({ where: { professionalId: req.params.id } });
  res.json(appointments);
});

// Listar agendamentos por período (admin)
router.get('/period', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  const { start, end } = req.query;
  const where = {};
  if (start && end) where.date = { [Op.between]: [start, end] };
  const appointments = await Appointment.findAll({ where });
  res.json(appointments);
});

// Criar agendamento
router.post('/', authenticateToken, async (req, res) => {
  const { professionalId, serviceId, date, time } = req.body;
  // Verificar disponibilidade do profissional
  const work = await WorkSchedule.findOne({ where: { professionalId, dayOfWeek: new Date(date).getDay() } });
  if (!work) return res.status(400).json({ message: 'Profissional não trabalha neste dia.' });
  if (time < work.startTime || time > work.endTime) return res.status(400).json({ message: 'Horário fora do expediente.' });
  // Verificar conflitos
  const conflict = await Appointment.findOne({ where: { professionalId, date, time, status: 'confirmado' } });
  if (conflict) return res.status(409).json({ message: 'Horário já agendado.' });
  const appointment = await Appointment.create({ userId: req.user.id, professionalId, serviceId, date, time });
  res.status(201).json(appointment);
});

// Atualizar status do agendamento
router.put('/:id/status', authenticateToken, async (req, res) => {
  const { status } = req.body;
  const appointment = await Appointment.findByPk(req.params.id);
  if (!appointment) return res.status(404).json({ message: 'Agendamento não encontrado.' });
  // Apenas admin, profissional ou dono pode alterar
  if (req.user.role !== 'admin' && req.user.id !== appointment.userId && req.user.id !== appointment.professionalId) {
    return res.status(403).json({ message: 'Acesso negado.' });
  }
  await appointment.update({ status });
  res.json(appointment);
});

// Cancelar agendamento
router.delete('/:id', authenticateToken, async (req, res) => {
  const appointment = await Appointment.findByPk(req.params.id);
  if (!appointment) return res.status(404).json({ message: 'Agendamento não encontrado.' });
  // Apenas admin, profissional ou dono pode cancelar
  if (req.user.role !== 'admin' && req.user.id !== appointment.userId && req.user.id !== appointment.professionalId) {
    return res.status(403).json({ message: 'Acesso negado.' });
  }
  await appointment.update({ status: 'cancelado' });
  res.json({ message: 'Agendamento cancelado.' });
});

module.exports = router;
