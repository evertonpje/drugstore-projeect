"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const server_1 = require("../server");
describe('Medicamentos CRUD', () => {
    let createdId = null;
    beforeAll(async () => {
        await server_1.prisma.medicamento.deleteMany({ where: { nomeComercial: 'TEST-MED' } }).catch(() => { });
    });
    afterAll(async () => {
        if (createdId) {
            await server_1.prisma.medicamento.delete({ where: { id: createdId } }).catch(() => { });
        }
        await server_1.prisma.$disconnect();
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
        const resCreate = await (0, supertest_1.default)(server_1.app).post('/medicamentos').send(payload);
        expect(resCreate.status).toBe(201);
        expect(resCreate.body).toHaveProperty('id');
        createdId = resCreate.body.id;
        const resAll = await (0, supertest_1.default)(server_1.app).get('/medicamentos');
        expect(resAll.status).toBe(200);
        expect(Array.isArray(resAll.body)).toBe(true);
        const resOne = await (0, supertest_1.default)(server_1.app).get(`/medicamentos/${createdId}`);
        expect(resOne.status).toBe(200);
        expect(resOne.body.nomeComercial).toBe(payload.nomeComercial);
        const resUpdate = await (0, supertest_1.default)(server_1.app).put(`/medicamentos/${createdId}`).send({ nomeComercial: 'TEST-MED-UPDATED' });
        expect(resUpdate.status).toBe(200);
        expect(resUpdate.body.nomeComercial).toBe('TEST-MED-UPDATED');
        const resDelete = await (0, supertest_1.default)(server_1.app).delete(`/medicamentos/${createdId}`);
        expect(resDelete.status).toBe(204);
        const resNotFound = await (0, supertest_1.default)(server_1.app).get(`/medicamentos/${createdId}`);
        expect(resNotFound.status).toBe(404);
        createdId = null;
    }, 20000);
});
