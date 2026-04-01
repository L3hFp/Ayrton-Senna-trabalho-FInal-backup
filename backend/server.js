// server.js
const express = require('express');
const cors = require('cors');
const morgan = require('morgan'); // ← ADICIONAR ISSO
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Carregar variáveis de ambiente
dotenv.config();

// Conectar ao banco de dados
connectDB();

const app = express();

// Middleware
app.use(morgan('dev')); // ← ADICIONAR ISSO (mostra requests no terminal)
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'API Senna funcionando!' });
});

// Rotas
app.use('/api/auth', require('./routes/auth'));

// Rota raiz
app.get('/', (req, res) => {
  res.json({ message: 'Bem-vindo à API Senna' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Erro interno do servidor'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📡 Ambiente: ${process.env.NODE_ENV || 'development'}`);
});