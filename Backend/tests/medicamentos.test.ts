import request from 'supertest';
import { app, prisma } from '../server';

describe('Medicamentos CRUD', () => {
  let createdId: number | null = null;

  beforeAll(async () => {
    await prisma.medicamento.deleteMany({ where: { nomeComercial: 'TEST-MED' } }).catch(() => {});
  });

  afterAll(async () => {
    if (createdId) {
      await prisma.medicamento.delete({ where: { id: createdId } }).catch(() => {});
    }
    await prisma.$disconnect();
  });

  test('Create -> Read -> Update -> Delete', async () => {
    const payload = {
      nomeComercial: 'TEST-MED',
      principioAtivo: 'Ativo',
      dosagem: '10mg',
      laboratorio: 'LabX',
      lote: 'L123',
      validade: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
      quantidadeEstoque: 100,
      estoqueMinimo: 10
    };

    const resCreate = await request(app).post('/medicamentos').send(payload);
    expect(resCreate.status).toBe(201);
    expect(resCreate.body).toHaveProperty('id');
    createdId = resCreate.body.id;

    const resAll = await request(app).get('/medicamentos');
    expect(resAll.status).toBe(200);
    expect(Array.isArray(resAll.body)).toBe(true);

    const resOne = await request(app).get(`/medicamentos/${createdId}`);
    expect(resOne.status).toBe(200);
    expect(resOne.body.nomeComercial).toBe(payload.nomeComercial);

    const resUpdate = await request(app).put(`/medicamentos/${createdId}`).send({ nomeComercial: 'TEST-MED-UPDATED' });
    expect(resUpdate.status).toBe(200);
    expect(resUpdate.body.nomeComercial).toBe('TEST-MED-UPDATED');

    const resDelete = await request(app).delete(`/medicamentos/${createdId}`);
    expect(resDelete.status).toBe(204);

    const resNotFound = await request(app).get(`/medicamentos/${createdId}`);
    expect(resNotFound.status).toBe(404);
    createdId = null;
  }, 20000);
});
