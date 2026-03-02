"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MedicamentoController {
    constructor(service) {
        this.service = service;
    }
    async getAll(req, res) {
        try {
            const list = await this.service.getAll();
            res.json(list);
        }
        catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Erro ao buscar medicamentos' });
        }
    }
    async getById(req, res) {
        try {
            const item = await this.service.getById(Number(req.params.id));
            if (!item)
                return res.status(404).json({ error: 'Medicamento não encontrado' });
            res.json(item);
        }
        catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Erro ao buscar medicamento' });
        }
    }
    async create(req, res) {
        try {
            const created = await this.service.create(req.body);
            res.status(201).json(created);
        }
        catch (err) {
            console.error(err);
            const status = err.status || 500;
            res.status(status).json({ error: err.message || 'Erro ao criar medicamento' });
        }
    }
    async update(req, res) {
        try {
            const updated = await this.service.update(Number(req.params.id), req.body);
            res.json(updated);
        }
        catch (err) {
            console.error(err);
            const status = err.status || 500;
            res.status(status).json({ error: err.message || 'Erro ao atualizar medicamento' });
        }
    }
    async remove(req, res) {
        try {
            await this.service.remove(Number(req.params.id));
            res.status(204).send();
        }
        catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Erro ao deletar medicamento' });
        }
    }
}
exports.default = MedicamentoController;
