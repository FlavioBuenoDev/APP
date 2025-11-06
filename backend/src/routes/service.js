const express = require('express');
const Service = require('../models/Service');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// Listar serviços
router.get('/', authenticateToken, async (req, res) => {
  const services = await Service.findAll();
  res.json(services);
});

// Criar serviço (admin)
router.post('/', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  const { name, description, price } = req.body;
  const service = await Service.create({ name, description, price });
  res.status(201).json(service);
});

// Atualizar serviço (admin)
router.put('/:id', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  const service = await Service.findByPk(req.params.id);
  if (!service) return res.status(404).json({ message: 'Serviço não encontrado.' });
  await service.update(req.body);
  res.json(service);
});

// Remover serviço (admin)
router.delete('/:id', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  const service = await Service.findByPk(req.params.id);
  if (!service) return res.status(404).json({ message: 'Serviço não encontrado.' });
  await service.destroy();
  res.json({ message: 'Serviço removido.' });
});

module.exports = router;
