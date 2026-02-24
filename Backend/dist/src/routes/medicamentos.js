"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const medicamentoRepository_1 = __importDefault(require("../repositories/medicamentoRepository"));
const medicamentoService_1 = __importDefault(require("../services/medicamentoService"));
const medicamentoController_1 = __importDefault(require("../controllers/medicamentoController"));
exports.default = (prisma) => {
    const router = (0, express_1.Router)();
    const repo = new medicamentoRepository_1.default(prisma);
    const service = new medicamentoService_1.default(repo);
    const controller = new medicamentoController_1.default(service);
    router.get('/', controller.getAll.bind(controller));
    router.get('/:id', controller.getById.bind(controller));
    router.post('/', controller.create.bind(controller));
    router.put('/:id', controller.update.bind(controller));
    router.delete('/:id', controller.remove.bind(controller));
    return router;
};
