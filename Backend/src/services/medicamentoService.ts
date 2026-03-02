import MedicamentoRepository from '../repositories/medicamentoRepository';
import { Medicamento } from '@prisma/client';

export default class MedicamentoService {
  constructor(private repo: MedicamentoRepository) {}

  getAll(): Promise<Medicamento[]> {
    return this.repo.findAll();
  }

  getById(id: number): Promise<Medicamento | null> {
    return this.repo.findById(id);
  }

  create(data: Partial<Medicamento>): Promise<Medicamento> {
    if (!data.nomeComercial) throw { status: 400, message: 'nomeComercial é obrigatório' };
    return this.repo.create(data);
  }

  update(id: number, data: Partial<Medicamento>): Promise<Medicamento> {
    return this.repo.update(id, data);
  }

  remove(id: number): Promise<Medicamento> {
    return this.repo.delete(id);
  }
}
