"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const medicamentos_1 = __importDefault(require("./medicamentos"));
exports.default = (app, prisma) => {
    app.use('/medicamentos', (0, medicamentos_1.default)(prisma));
};
