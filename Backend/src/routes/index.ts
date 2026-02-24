import { Express } from 'express';
import { PrismaClient } from '@prisma/client';
import medicamentosRouter from './medicamentos';

export default (app: Express, prisma: PrismaClient) => {
  app.use('/medicamentos', medicamentosRouter(prisma));
};
