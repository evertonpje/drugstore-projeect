import { Request, Response } from 'express';
import MedicamentoService from '../services/medicamentoService';

export default class MedicamentoController {
  constructor(private service: MedicamentoService) {}

  async getAll(req: Request, res: Response) {
    try {
      const list = await this.service.getAll();
      res.json(list);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Erro ao buscar medicamentos' });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const item = await this.service.getById(Number(req.params.id));
      if (!item) return res.status(404).json({ error: 'Medicamento não encontrado' });
      res.json(item);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Erro ao buscar medicamento' });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const created = await this.service.create(req.body);
      res.status(201).json(created);
    } catch (err:any) {
      console.error(err);
      const status = err.status || 500;
      res.status(status).json({ error: err.message || 'Erro ao criar medicamento' });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const updated = await this.service.update(Number(req.params.id), req.body);
      res.json(updated);
    } catch (err:any) {
      console.error(err);
      const status = err.status || 500;
      res.status(status).json({ error: err.message || 'Erro ao atualizar medicamento' });
    }
  }

  async remove(req: Request, res: Response) {
    try {
      await this.service.remove(Number(req.params.id));
      res.status(204).send();
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Erro ao deletar medicamento' });
    }
  }
}
