import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import MedicamentoRepository from '../repositories/medicamentoRepository';
import MedicamentoService from '../services/medicamentoService';
import MedicamentoController from '../controllers/medicamentoController';

export default (prisma: PrismaClient): Router => {
  const router = Router();
  const repo = new MedicamentoRepository(prisma);
  const service = new MedicamentoService(repo);
  const controller = new MedicamentoController(service);

  router.get('/', controller.getAll.bind(controller));
  router.get('/:id', controller.getById.bind(controller));
  router.post('/', controller.create.bind(controller));
  router.put('/:id', controller.update.bind(controller));
  router.delete('/:id', controller.remove.bind(controller));

  return router;
};
