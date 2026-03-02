-- CreateTable
CREATE TABLE `PessoaFisica` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(191) NOT NULL,
    `cpf` VARCHAR(191) NOT NULL,
    `telefone` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `PessoaFisica_cpf_key`(`cpf`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Administrador` (
    `idPessoa` INTEGER NOT NULL,
    `login` VARCHAR(191) NOT NULL,
    `senha` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Administrador_login_key`(`login`),
    PRIMARY KEY (`idPessoa`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Paciente` (
    `idPessoa` INTEGER NOT NULL,
    `endereco` VARCHAR(191) NOT NULL,
    `dataNascimento` DATETIME(3) NOT NULL,

    PRIMARY KEY (`idPessoa`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Voluntario` (
    `idPessoa` INTEGER NOT NULL,
    `pastoral` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`idPessoa`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Medicamento` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nomeComercial` VARCHAR(191) NOT NULL,
    `principioAtivo` VARCHAR(191) NOT NULL,
    `dosagem` VARCHAR(191) NOT NULL,
    `laboratorio` VARCHAR(191) NOT NULL,
    `lote` VARCHAR(191) NOT NULL,
    `validade` DATETIME(3) NOT NULL,
    `quantidadeEstoque` INTEGER NOT NULL,
    `estoqueMinimo` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Receita` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `dataEmissao` DATETIME(3) NOT NULL,
    `medicoResponsavel` VARCHAR(191) NOT NULL,
    `pacienteId` INTEGER NOT NULL,
    `voluntarioId` INTEGER NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ItemReceita` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `quantidadePrescrita` INTEGER NOT NULL,
    `quantidadeEntregue` INTEGER NOT NULL,
    `statusEntrega` BOOLEAN NOT NULL,
    `receitaId` INTEGER NOT NULL,
    `medicamentoId` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `FilaAtendimento` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `posicao` INTEGER NOT NULL,
    `prioridade` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `horaEntrada` DATETIME(3) NOT NULL,
    `receitaId` INTEGER NOT NULL,

    UNIQUE INDEX `FilaAtendimento_receitaId_key`(`receitaId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Administrador` ADD CONSTRAINT `Administrador_idPessoa_fkey` FOREIGN KEY (`idPessoa`) REFERENCES `PessoaFisica`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Paciente` ADD CONSTRAINT `Paciente_idPessoa_fkey` FOREIGN KEY (`idPessoa`) REFERENCES `PessoaFisica`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Voluntario` ADD CONSTRAINT `Voluntario_idPessoa_fkey` FOREIGN KEY (`idPessoa`) REFERENCES `PessoaFisica`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Receita` ADD CONSTRAINT `Receita_pacienteId_fkey` FOREIGN KEY (`pacienteId`) REFERENCES `Paciente`(`idPessoa`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Receita` ADD CONSTRAINT `Receita_voluntarioId_fkey` FOREIGN KEY (`voluntarioId`) REFERENCES `Voluntario`(`idPessoa`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ItemReceita` ADD CONSTRAINT `ItemReceita_receitaId_fkey` FOREIGN KEY (`receitaId`) REFERENCES `Receita`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ItemReceita` ADD CONSTRAINT `ItemReceita_medicamentoId_fkey` FOREIGN KEY (`medicamentoId`) REFERENCES `Medicamento`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `FilaAtendimento` ADD CONSTRAINT `FilaAtendimento_receitaId_fkey` FOREIGN KEY (`receitaId`) REFERENCES `Receita`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
