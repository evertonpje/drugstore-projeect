import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Cria o admin principal
  const senhaHash = await bcrypt.hash('admin', 10);
  
  await prisma.voluntario.upsert({
    where: { cpf: '000.000.000-00' },
    update: {},
    create: {
      nome: 'admin',
      senha: senhaHash,
      cpf: '000.000.000-00',
      telefone: '(00) 00000-0000',
      dataNasc: new Date('1990-01-01'),
      isAdmin: true,
    },
  });

  console.log('✅ Admin criado: nome=admin, senha=admin');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
