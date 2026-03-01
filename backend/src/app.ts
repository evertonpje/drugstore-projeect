import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import authRoutes from './routes/auth.routes';
import pacienteRoutes from './routes/paciente.routes';
import medicamentoRoutes from './routes/medicamento.routes';
import receitaRoutes from './routes/receita.routes';
import voluntarioRoutes from './routes/voluntario.routes';
import filaRoutes from './routes/fila.routes';
import relatorioRoutes from './routes/relatorio.routes';

const app = express();

app.use(cors());
app.use(express.json());

// Rotas públicas
app.use('/api/auth', authRoutes);

// Rotas protegidas
app.use('/api/pacientes', pacienteRoutes);
app.use('/api/medicamentos', medicamentoRoutes);
app.use('/api/receitas', receitaRoutes);
app.use('/api/fila', filaRoutes);
app.use('/api/relatorios', relatorioRoutes);

// Rota de voluntários — apenas admin
app.use('/api/voluntarios', voluntarioRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada.' });
});

export default app;
