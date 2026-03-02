import { PrismaClient, Medicamento } from '@prisma/client';

export default class MedicamentoRepository {
  constructor(private prisma: PrismaClient) {}

  findAll(): Promise<Medicamento[]> {
    return this.prisma.medicamento.findMany();
  }

  findById(id: number): Promise<Medicamento | null> {
    return this.prisma.medicamento.findUnique({ where: { id: Number(id) } });
  }

  create(data: Partial<Medicamento>): Promise<Medicamento> {
    return this.prisma.medicamento.create({ data: data as any });
  }

  update(id: number, data: Partial<Medicamento>): Promise<Medicamento> {
    return this.prisma.medicamento.update({ where: { id: Number(id) }, data: data as any });
  }

  delete(id: number): Promise<Medicamento> {
    return this.prisma.medicamento.delete({ where: { id: Number(id) } });
  }
}
