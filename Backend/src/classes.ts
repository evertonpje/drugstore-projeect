export class PessoaFisica {
  constructor(
    public nome: string,
    public cpf: string,
    public telefone: string
  ) {}
}

export class Administrador extends PessoaFisica {
  constructor(
    nome: string,
    cpf: string,
    telefone: string,
    public login: string,
    public senha: string
  ) {
    super(nome, cpf, telefone);
  }
}

export class Paciente extends PessoaFisica {
  constructor(
    nome: string,
    cpf: string,
    telefone: string,
    public endereco: string,
    public dataNascimento: Date
  ) {
    super(nome, cpf, telefone);
  }
}

export class Voluntario extends PessoaFisica {
  constructor(
    nome: string,
    cpf: string,
    telefone: string,
    public pastoral: string
  ) {
    super(nome, cpf, telefone);
  }
}

export class Medicamento {
  constructor(
    public nomeComercial: string,
    public principioAtivo: string,
    public dosagem: string,
    public laboratorio: string,
    public lote: string,
    public validade: Date,
    public quantidadeEstoque: number,
    public estoqueMinimo: number
  ) {}
}

export class Receita {
  constructor(
    public dataEmissao: Date,
    public medicoResponsavel: string,
    public pacienteId: number,
    public voluntarioId: number | null
  ) {}
}

export class ItemReceita {
  constructor(
    public quantidadePrescrita: number,
    public quantidadeEntregue: number,
    public statusEntrega: boolean,
    public receitaId: number,
    public medicamentoId: number
  ) {}
}

export class FilaAtendimento {
  constructor(
    public posicao: number,
    public prioridade: string,
    public status: string,
    public horaEntrada: Date,
    public receitaId: number
  ) {}
}
