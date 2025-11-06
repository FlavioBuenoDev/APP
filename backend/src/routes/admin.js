const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const User = require('../models/User');
const Service = require('../models/Service');
const Professional = require('../models/Professional');
const Appointment = require('../models/Appointment');

const router = express.Router();

// Relatórios e estatísticas (exemplo)
router.get('/stats', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  const users = await User.count();
  const services = await Service.count();
  const professionals = await Professional.count();
  const appointments = await Appointment.count();
  res.json({ users, services, professionals, appointments });
});

module.exports = router;
