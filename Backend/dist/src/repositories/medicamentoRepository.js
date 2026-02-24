"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MedicamentoRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll() {
        return this.prisma.medicamento.findMany();
    }
    findById(id) {
        return this.prisma.medicamento.findUnique({ where: { id: Number(id) } });
    }
    create(data) {
        return this.prisma.medicamento.create({ data: data });
    }
    update(id, data) {
        return this.prisma.medicamento.update({ where: { id: Number(id) }, data: data });
    }
    delete(id) {
        return this.prisma.medicamento.delete({ where: { id: Number(id) } });
    }
}
exports.default = MedicamentoRepository;
