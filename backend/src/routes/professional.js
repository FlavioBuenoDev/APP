const express = require('express');
const Professional = require('../models/Professional');
const Service = require('../models/Service');
const ProfessionalService = require('../models/ProfessionalService');
const WorkSchedule = require('../models/WorkSchedule');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// Listar profissionais
router.get('/', authenticateToken, async (req, res) => {
  const professionals = await Professional.findAll({ include: [Service, WorkSchedule] });
  res.json(professionals);
});

// Criar profissional (admin)
router.post('/', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  const { name, specialty, description, services, workSchedules } = req.body;
  const professional = await Professional.create({ name, specialty, description });
  if (services) await professional.setServices(services);
  if (workSchedules) await WorkSchedule.bulkCreate(workSchedules.map(ws => ({ ...ws, professionalId: professional.id })));
  res.status(201).json(professional);
});

// Atualizar profissional (admin)
router.put('/:id', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  const professional = await Professional.findByPk(req.params.id);
  if (!professional) return res.status(404).json({ message: 'Profissional não encontrado.' });
  await professional.update(req.body);
  res.json(professional);
});

// Remover profissional (admin)
router.delete('/:id', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  const professional = await Professional.findByPk(req.params.id);
  if (!professional) return res.status(404).json({ message: 'Profissional não encontrado.' });
  await professional.destroy();
  res.json({ message: 'Profissional removido.' });
});

module.exports = router;
