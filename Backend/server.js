require('dotenv').config();
const express = require('express');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/medicamentos', async (req, res) => {
  try {
    const lista = await prisma.medicamento.findMany();
    res.json(lista);
  } catch (err) {
    console.error('Erro ao buscar medicamentos:', err);
    res.status(500).json({ error: 'Erro ao acessar o banco' });
  }
});

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
