import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Limpar dados existentes (opcional)
  await prisma.receitaItem.deleteMany();
  await prisma.fila.deleteMany();
  await prisma.receita.deleteMany();
  await prisma.medicamento.deleteMany();
  await prisma.paciente.deleteMany();
  await prisma.voluntario.deleteMany();

  // 1. VOLUNTÁRIOS
  console.log('📋 Criando voluntários...');
  
  const senhaHash = await bcrypt.hash('admin', 10);
  const senhaVoluntario = await bcrypt.hash('123456', 10);

  const voluntarios = await Promise.all([
    prisma.voluntario.create({
      data: {
        nome: 'admin',
        senha: senhaHash,
        cpf: '000.000.000-00',
        telefone: '(11) 99999-9999',
        dataNasc: new Date('1985-01-15'),
        isAdmin: true,
      },
    }),
    prisma.voluntario.create({
      data: {
        nome: 'Maria Silva Santos',
        senha: senhaVoluntario,
        cpf: '111.222.333-44',
        telefone: '(11) 91234-5678',
        dataNasc: new Date('1990-03-22'),
        isAdmin: false,
      },
    }),
    prisma.voluntario.create({
      data: {
        nome: 'João Pedro Costa',
        senha: senhaVoluntario,
        cpf: '222.333.444-55',
        telefone: '(11) 92345-6789',
        dataNasc: new Date('1988-07-10'),
        isAdmin: false,
      },
    }),
    prisma.voluntario.create({
      data: {
        nome: 'Ana Paula Oliveira',
        senha: senhaVoluntario,
        cpf: '333.444.555-66',
        telefone: '(11) 93456-7890',
        dataNasc: new Date('1992-11-05'),
        isAdmin: false,
      },
    }),
  ]);

  // 2. PACIENTES
  console.log('👥 Criando pacientes...');
  
  const pacientes = await Promise.all([
    prisma.paciente.create({
      data: {
        nome: 'Carlos Eduardo Fernandes',
        cpf: '444.555.666-77',
        telefone: '(11) 94567-8901',
        dataNasc: new Date('1970-05-15'),
        endereco: 'Rua das Flores, 123 - São Paulo, SP',
      },
    }),
    prisma.paciente.create({
      data: {
        nome: 'Fernanda Alves Rodrigues',
        cpf: '555.666.777-88',
        telefone: '(11) 95678-9012',
        dataNasc: new Date('1985-08-20'),
        endereco: 'Av. Paulista, 456 - São Paulo, SP',
      },
    }),
    prisma.paciente.create({
      data: {
        nome: 'Roberto Carlos Lima',
        cpf: '666.777.888-99',
        telefone: '(11) 96789-0123',
        dataNasc: new Date('1960-12-03'),
        endereco: 'Rua Augusta, 789 - São Paulo, SP',
      },
    }),
    prisma.paciente.create({
      data: {
        nome: 'Mariana Costa Souza',
        cpf: '777.888.999-00',
        telefone: '(11) 97890-1234',
        dataNasc: new Date('1995-02-28'),
        endereco: 'Rua Consolação, 321 - São Paulo, SP',
      },
    }),
    prisma.paciente.create({
      data: {
        nome: 'José Antonio Silva',
        cpf: '888.999.000-11',
        telefone: '(11) 98901-2345',
        dataNasc: new Date('1955-09-12'),
        endereco: 'Rua Liberdade, 654 - São Paulo, SP',
      },
    }),
    prisma.paciente.create({
      data: {
        nome: 'Sandra Maria Pereira',
        cpf: '999.000.111-22',
        telefone: '(11) 99012-3456',
        dataNasc: new Date('1980-04-07'),
        endereco: 'Av. Ibirapuera, 987 - São Paulo, SP',
      },
    }),
  ]);

  // 3. MEDICAMENTOS
  console.log('💊 Criando medicamentos...');
  
  const medicamentos = await Promise.all([
    prisma.medicamento.create({
      data: {
        nomeComercial: 'Dipirona 500mg',
        principioAtivo: 'Dipirona Sódica',
        dosagem: '500mg',
        laboratorio: 'EMS',
        lote: 'DIP2024001',
        validade: new Date('2025-12-31'),
        quantidade: 150,
      },
    }),
    prisma.medicamento.create({
      data: {
        nomeComercial: 'Paracetamol 750mg',
        principioAtivo: 'Paracetamol',
        dosagem: '750mg',
        laboratorio: 'Medley',
        lote: 'PAR2024002',
        validade: new Date('2026-06-30'),
        quantidade: 200,
      },
    }),
    prisma.medicamento.create({
      data: {
        nomeComercial: 'Omeprazol 20mg',
        principioAtivo: 'Omeprazol',
        dosagem: '20mg',
        laboratorio: 'EuroFarma',
        lote: 'OME2024003',
        validade: new Date('2025-08-15'),
        quantidade: 80,
      },
    }),
    prisma.medicamento.create({
      data: {
        nomeComercial: 'Losartana 50mg',
        principioAtivo: 'Losartana Potássica',
        dosagem: '50mg',
        laboratorio: 'Sandoz',
        lote: 'LOS2024004',
        validade: new Date('2025-10-20'),
        quantidade: 120,
      },
    }),
    prisma.medicamento.create({
      data: {
        nomeComercial: 'Metformina 850mg',
        principioAtivo: 'Cloridrato de Metformina',
        dosagem: '850mg',
        laboratorio: 'Neo Química',
        lote: 'MET2024005',
        validade: new Date('2025-11-30'),
        quantidade: 100,
      },
    }),
    prisma.medicamento.create({
      data: {
        nomeComercial: 'Sinvastatina 20mg',
        principioAtivo: 'Sinvastatina',
        dosagem: '20mg',
        laboratorio: 'Germed',
        lote: 'SIN2024006',
        validade: new Date('2025-09-10'),
        quantidade: 90,
      },
    }),
    prisma.medicamento.create({
      data: {
        nomeComercial: 'Captopril 25mg',
        principioAtivo: 'Captopril',
        dosagem: '25mg',
        laboratorio: 'Teuto',
        lote: 'CAP2024007',
        validade: new Date('2025-07-25'),
        quantidade: 75,
      },
    }),
    prisma.medicamento.create({
      data: {
        nomeComercial: 'Ibuprofeno 600mg',
        principioAtivo: 'Ibuprofeno',
        dosagem: '600mg',
        laboratorio: 'Sanofi',
        lote: 'IBU2024008',
        validade: new Date('2025-12-15'),
        quantidade: 110,
      },
    }),
  ]);

  // 4. RECEITAS
  console.log('📋 Criando receitas...');
  
  const receitas = await Promise.all([
    prisma.receita.create({
      data: {
        data: new Date('2024-02-15'),
        medico: 'Dr. Paulo Henrique Silva - CRM 12345',
        pacienteId: pacientes[0].id,
        voluntarioId: voluntarios[1].id,
      },
    }),
    prisma.receita.create({
      data: {
        data: new Date('2024-02-20'),
        medico: 'Dra. Carla Mendes - CRM 23456',
        pacienteId: pacientes[1].id,
        voluntarioId: voluntarios[2].id,
      },
    }),
    prisma.receita.create({
      data: {
        data: new Date('2024-02-25'),
        medico: 'Dr. Ricardo Santos - CRM 34567',
        pacienteId: pacientes[2].id,
        voluntarioId: voluntarios[1].id,
      },
    }),
    prisma.receita.create({
      data: {
        data: new Date('2024-03-01'),
        medico: 'Dra. Fernanda Costa - CRM 45678',
        pacienteId: pacientes[3].id,
        voluntarioId: voluntarios[3].id,
      },
    }),
    prisma.receita.create({
      data: {
        data: new Date('2024-03-02'),
        medico: 'Dr. João Pedro Lima - CRM 56789',
        pacienteId: pacientes[4].id,
        voluntarioId: voluntarios[2].id,
      },
    }),
  ]);

  // 5. ITENS DAS RECEITAS
  console.log('📝 Criando itens das receitas...');
  
  await Promise.all([
    // Receita 1: Carlos - Dipirona e Paracetamol
    prisma.receitaItem.create({
      data: {
        receitaId: receitas[0].id,
        medicamentoId: medicamentos[0].id, // Dipirona
        quantidade: 20,
      },
    }),
    prisma.receitaItem.create({
      data: {
        receitaId: receitas[0].id,
        medicamentoId: medicamentos[1].id, // Paracetamol
        quantidade: 15,
      },
    }),
    // Receita 2: Fernanda - Omeprazol
    prisma.receitaItem.create({
      data: {
        receitaId: receitas[1].id,
        medicamentoId: medicamentos[2].id, // Omeprazol
        quantidade: 30,
      },
    }),
    // Receita 3: Roberto - Losartana e Captopril
    prisma.receitaItem.create({
      data: {
        receitaId: receitas[2].id,
        medicamentoId: medicamentos[3].id, // Losartana
        quantidade: 30,
      },
    }),
    prisma.receitaItem.create({
      data: {
        receitaId: receitas[2].id,
        medicamentoId: medicamentos[6].id, // Captopril
        quantidade: 30,
      },
    }),
    // Receita 4: Mariana - Ibuprofeno
    prisma.receitaItem.create({
      data: {
        receitaId: receitas[3].id,
        medicamentoId: medicamentos[7].id, // Ibuprofeno
        quantidade: 12,
      },
    }),
    // Receita 5: José - Metformina e Sinvastatina
    prisma.receitaItem.create({
      data: {
        receitaId: receitas[4].id,
        medicamentoId: medicamentos[4].id, // Metformina
        quantidade: 60,
      },
    }),
    prisma.receitaItem.create({
      data: {
        receitaId: receitas[4].id,
        medicamentoId: medicamentos[5].id, // Sinvastatina
        quantidade: 30,
      },
    }),
  ]);

  // 6. FILA DE ATENDIMENTO
  console.log('⏳ Criando fila de atendimento...');
  
  await Promise.all([
    prisma.fila.create({
      data: {
        receitaId: receitas[0].id,
        posicao: 1,
        entregue: true,
      },
    }),
    prisma.fila.create({
      data: {
        receitaId: receitas[1].id,
        posicao: 2,
        entregue: true,
      },
    }),
    prisma.fila.create({
      data: {
        receitaId: receitas[2].id,
        posicao: 3,
        entregue: false,
      },
    }),
    prisma.fila.create({
      data: {
        receitaId: receitas[3].id,
        posicao: 4,
        entregue: false,
      },
    }),
    prisma.fila.create({
      data: {
        receitaId: receitas[4].id,
        posicao: 5,
        entregue: false,
      },
    }),
  ]);

  console.log('✅ Seed concluído com sucesso!');
  console.log('');
  console.log('📊 Dados criados:');
  console.log(`   • ${voluntarios.length} voluntários`);
  console.log(`   • ${pacientes.length} pacientes`);
  console.log(`   • ${medicamentos.length} medicamentos`);
  console.log(`   • ${receitas.length} receitas`);
  console.log('   • 8 itens de receita');
  console.log('   • 5 itens na fila');
  console.log('');
  console.log('🔑 Credenciais de acesso:');
  console.log('   • Admin: nome=admin, senha=admin');
  console.log('   • Voluntários: senha=123456');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
