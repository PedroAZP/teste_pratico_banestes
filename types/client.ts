export interface Cliente {
  id: string;
  cpfCnpj: string;
  rg?: string;
  dataNascimento: string;
  nome: string;
  nomeSocial?: string;
  email: string;
  endereco: string;
  rendaAnual: number;
  patrimonio: number;
  estadoCivil: string;
  codigoAgencia: string;
}

export interface Conta {
  id: string;
  cpfCnpjCliente: string;
  tipo: string;
  saldo: number;
  limiteCredito: number;
  creditoDisponivel: number;
}

export interface Agencia {
  id: string;
  codigo: string;
  nome: string;
  endereco: string;
}

export interface ClienteComRelacoes extends Cliente {
  agencia: Agencia | null;
  conta: Conta[];
}
