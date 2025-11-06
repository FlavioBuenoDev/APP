require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

// Importar modelos para sincronização
const sequelize = require('./config/database');
require('./models/User');
require('./models/Service');
require('./models/Professional');
require('./models/ProfessionalService');
require('./models/WorkSchedule');
require('./models/Appointment');

// Sincronizar banco de dados
sequelize.sync().then(() => {
  console.log('Banco de dados sincronizado.');
});

// Rotas
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/user'));
app.use('/api/services', require('./routes/service'));
app.use('/api/professionals', require('./routes/professional'));
app.use('/api/appointments', require('./routes/appointment'));
app.use('/api/admin', require('./routes/admin'));

app.get('/', (req, res) => {
  res.send('API de Agendamento rodando!');
});

// Exemplo de evento Socket.IO
io.on('connection', (socket) => {
  console.log('Novo cliente conectado:', socket.id);
  socket.on('disconnect', () => {
    console.log('Cliente desconectado:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
