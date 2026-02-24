"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilaAtendimento = exports.ItemReceita = exports.Receita = exports.Medicamento = exports.Voluntario = exports.Paciente = exports.Administrador = exports.PessoaFisica = void 0;
class PessoaFisica {
    constructor(nome, cpf, telefone) {
        this.nome = nome;
        this.cpf = cpf;
        this.telefone = telefone;
    }
}
exports.PessoaFisica = PessoaFisica;
class Administrador extends PessoaFisica {
    constructor(nome, cpf, telefone, login, senha) {
        super(nome, cpf, telefone);
        this.login = login;
        this.senha = senha;
    }
}
exports.Administrador = Administrador;
class Paciente extends PessoaFisica {
    constructor(nome, cpf, telefone, endereco, dataNascimento) {
        super(nome, cpf, telefone);
        this.endereco = endereco;
        this.dataNascimento = dataNascimento;
    }
}
exports.Paciente = Paciente;
class Voluntario extends PessoaFisica {
    constructor(nome, cpf, telefone, pastoral) {
        super(nome, cpf, telefone);
        this.pastoral = pastoral;
    }
}
exports.Voluntario = Voluntario;
class Medicamento {
    constructor(nomeComercial, principioAtivo, dosagem, laboratorio, lote, validade, quantidadeEstoque, estoqueMinimo) {
        this.nomeComercial = nomeComercial;
        this.principioAtivo = principioAtivo;
        this.dosagem = dosagem;
        this.laboratorio = laboratorio;
        this.lote = lote;
        this.validade = validade;
        this.quantidadeEstoque = quantidadeEstoque;
        this.estoqueMinimo = estoqueMinimo;
    }
}
exports.Medicamento = Medicamento;
class Receita {
    constructor(dataEmissao, medicoResponsavel, pacienteId, voluntarioId) {
        this.dataEmissao = dataEmissao;
        this.medicoResponsavel = medicoResponsavel;
        this.pacienteId = pacienteId;
        this.voluntarioId = voluntarioId;
    }
}
exports.Receita = Receita;
class ItemReceita {
    constructor(quantidadePrescrita, quantidadeEntregue, statusEntrega, receitaId, medicamentoId) {
        this.quantidadePrescrita = quantidadePrescrita;
        this.quantidadeEntregue = quantidadeEntregue;
        this.statusEntrega = statusEntrega;
        this.receitaId = receitaId;
        this.medicamentoId = medicamentoId;
    }
}
exports.ItemReceita = ItemReceita;
class FilaAtendimento {
    constructor(posicao, prioridade, status, horaEntrada, receitaId) {
        this.posicao = posicao;
        this.prioridade = prioridade;
        this.status = status;
        this.horaEntrada = horaEntrada;
        this.receitaId = receitaId;
    }
}
exports.FilaAtendimento = FilaAtendimento;
