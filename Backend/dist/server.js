"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = exports.app = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importDefault(require("express"));
const client_1 = require("@prisma/client");
const routes_1 = __importDefault(require("./src/routes"));
const app = (0, express_1.default)();
exports.app = app;
const prisma = new client_1.PrismaClient();
exports.prisma = prisma;
const PORT = process.env.PORT || 3000;
app.use(express_1.default.json());
// register routes
(0, routes_1.default)(app, prisma);
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`API rodando em http://localhost:${PORT}`);
    });
    process.on('SIGINT', async () => {
        await prisma.$disconnect();
        process.exit(0);
    });
}
