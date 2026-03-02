"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MedicamentoService {
    constructor(repo) {
        this.repo = repo;
    }
    getAll() {
        return this.repo.findAll();
    }
    getById(id) {
        return this.repo.findById(id);
    }
    create(data) {
        if (!data.nomeComercial)
            throw { status: 400, message: 'nomeComercial é obrigatório' };
        return this.repo.create(data);
    }
    update(id, data) {
        return this.repo.update(id, data);
    }
    remove(id) {
        return this.repo.delete(id);
    }
}
exports.default = MedicamentoService;
