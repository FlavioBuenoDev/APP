const express = require('express');
const User = require('../models/User');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// Listar todos os usuários (admin)
router.get('/', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  const users = await User.findAll({ attributes: { exclude: ['password'] } });
  res.json(users);
});

// Buscar usuário por ID (admin ou o próprio usuário)
router.get('/:id', authenticateToken, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.id != req.params.id) {
    return res.status(403).json({ message: 'Acesso negado.' });
  }
  const user = await User.findByPk(req.params.id, { attributes: { exclude: ['password'] } });
  if (!user) return res.status(404).json({ message: 'Usuário não encontrado.' });
  res.json(user);
});

// Atualizar usuário (admin ou o próprio usuário)
router.put('/:id', authenticateToken, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.id != req.params.id) {
    return res.status(403).json({ message: 'Acesso negado.' });
  }
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: 'Usuário não encontrado.' });
  await user.update(req.body);
  res.json({ message: 'Usuário atualizado.' });
});

// Remover usuário (admin)
router.delete('/:id', authenticateToken, authorizeRoles('admin'), async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: 'Usuário não encontrado.' });
  await user.destroy();
  res.json({ message: 'Usuário removido.' });
});

module.exports = router;
