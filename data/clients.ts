import { Agencia, Cliente, Conta } from "@/types/client";

export const AGENCIAS_DATA: Agencia[] = [
  {
    id: "ag-1",
    codigo: 1,
    nome: "Faria Lima Private",
    endereco: "Av. Brigadeiro Faria Lima, 2250, 10º Andar - Pinheiros, São Paulo - SP",
  },
  {
    id: "ag-42",
    codigo: 42,
    nome: "Paulista Corporate",
    endereco: "Av. Paulista, 1800, 15º Andar - Bela Vista, São Paulo - SP",
  },
  {
    id: "ag-108",
    codigo: 108,
    nome: "Leblon Wealth",
    endereco: "Av. Ataulfo de Paiva, 1100, 4º Andar - Leblon, Rio de Janeiro - RJ",
  },
  {
    id: "ag-215",
    codigo: 215,
    nome: "Brasília Esplanada",
    endereco: "SAS Quadra 05, Bloco A - Asa Sul, Brasília - DF",
  },
];

export const CLIENTES_DATA: Cliente[] = [
  {
    id: "1",
    cpfCnpj: "284.910.458-72",
    rg: "34.819.201-9",
    dataNascimento: new Date("1982-08-14T00:00:00"),
    nome: "Eduardo Albuquerque de Vasconcelos",
    nomeSocial: "Eduardo Vasconcelos",
    email: "eduardo.vasconcelos@albuquerqueholding.com.br",
    endereco: "Av. Brigadeiro Faria Lima, 3477, Apto 182 - Itaim Bibi, São Paulo - SP",
    rendaAnual: 1850000,
    patrimonio: 14500000,
    estadoCivil: "Casado",
    codigoAgencia: 1,
  },
  {
    id: "2",
    cpfCnpj: "18.492.394/0001-92",
    dataNascimento: new Date("2008-11-03T00:00:00"),
    nome: "Construtora Horizonte S/A",
    nomeSocial: "Horizonte Empreendimentos Imobiliários",
    email: "tesouraria@horizonte.eng.br",
    endereco: "Av. Engenheiro Luís Carlos Berrini, 105, 14º Andar - São Paulo - SP",
    rendaAnual: 48900000,
    patrimonio: 180000000,
    estadoCivil: "Solteiro",
    codigoAgencia: 42,
  },
  {
    id: "3",
    cpfCnpj: "319.482.188-44",
    rg: "28.119.040-5",
    dataNascimento: new Date("1979-05-22T00:00:00"),
    nome: "Mariana Tavares Rios",
    nomeSocial: "Dra. Mariana Rios",
    email: "dra.marianarios@clinica.com.br",
    endereco: "Av. Delfim Moreira, 820, Apto 401 - Leblon, Rio de Janeiro - RJ",
    rendaAnual: 2400000,
    patrimonio: 19800000,
    estadoCivil: "Divorciado",
    codigoAgencia: 108,
  },
  {
    id: "4",
    cpfCnpj: "512.980.281-18",
    rg: "MG-14.890.112",
    dataNascimento: new Date("1993-02-09T00:00:00"),
    nome: "Lucas Silveira Mendes",
    nomeSocial: "Lucas Silveira",
    email: "lucas.sm@silveiradev.io",
    endereco: "Rua Paraíba, 1300, Apto 902 - Savassi, Belo Horizonte - MG",
    rendaAnual: 960000,
    patrimonio: 3200000,
    estadoCivil: "Solteiro",
    codigoAgencia: 1,
  },
  {
    id: "5",
    cpfCnpj: "229.843.918-02",
    rg: "31.902.812-4",
    dataNascimento: new Date("1977-09-18T00:00:00"),
    nome: "Beatriz Ferreira Novaes",
    nomeSocial: "Beatriz Novaes",
    email: "bnovaes@holdingalpha.com",
    endereco: "Rua Curitiba, 850 - Jardim Paulista, São Paulo - SP",
    rendaAnual: 3800000,
    patrimonio: 28500000,
    estadoCivil: "Casado",
    codigoAgencia: 1,
  },
  {
    id: "6",
    cpfCnpj: "09.112.598/0001-41",
    dataNascimento: new Date("2005-04-12T00:00:00"),
    nome: "Agropecuária Santa Tereza Ltda",
    nomeSocial: "Fazenda Santa Tereza",
    email: "financeiro@fazendasantatereza.agr.br",
    endereco: "Rodovia MT-130, Km 42 - Primavera do Leste - MT",
    rendaAnual: 32500000,
    patrimonio: 95000000,
    estadoCivil: "Solteiro",
    codigoAgencia: 215,
  },
  {
    id: "7",
    cpfCnpj: "199.340.512-88",
    rg: "21.440.918-3",
    dataNascimento: new Date("1986-12-01T00:00:00"),
    nome: "Rodrigo Paiva Castello",
    email: "castello.arq@atelier.br",
    endereco: "Rua Dias Ferreira, 415, Cob. 02 - Leblon, Rio de Janeiro - RJ",
    rendaAnual: 780000,
    patrimonio: 4100000,
    estadoCivil: "Casado",
    codigoAgencia: 108,
  },
  {
    id: "8",
    cpfCnpj: "401.882.938-10",
    rg: "19.552.301-7",
    dataNascimento: new Date("1968-03-27T00:00:00"),
    nome: "Helena Montenegro Prado",
    nomeSocial: "Helena Prado",
    email: "helenaprado@montenegro.adv.br",
    endereco: "Alameda Santos, 1290, Conj. 81 - Cerqueira César, São Paulo - SP",
    rendaAnual: 4200000,
    patrimonio: 35000000,
    estadoCivil: "Viúvo",
    codigoAgencia: 1,
  },
  {
    id: "9",
    cpfCnpj: "26.848.119/0001-88",
    dataNascimento: new Date("2012-07-19T00:00:00"),
    nome: "Vektor Logística Integrada Eireli",
    nomeSocial: "Vektor Express",
    email: "controladoria@vektorlog.com.br",
    endereco: "Av. Senador Feijó, 686 - Vila Mathias, Santos - SP",
    rendaAnual: 19200000,
    patrimonio: 42000000,
    estadoCivil: "Solteiro",
    codigoAgencia: 42,
  },
  {
    id: "10",
    cpfCnpj: "381.729.048-52",
    rg: "44.102.889-1",
    dataNascimento: new Date("1995-10-08T00:00:00"),
    nome: "Gabriel Zanin Siqueira",
    email: "gabriel.zanin@finanalytics.io",
    endereco: "Rua Haddock Lobo, 595, Apto 112 - Cerqueira César, São Paulo - SP",
    rendaAnual: 620000,
    patrimonio: 1950000,
    estadoCivil: "Solteiro",
    codigoAgencia: 1,
  },
];

export const CONTAS_DATA: Conta[] = [
  {
    id: "acc-1",
    cpfCnpjCliente: "284.910.458-72",
    tipo: "corrente",
    saldo: 487650.2,
    limiteCredito: 250000,
    creditoDisponivel: 250000,
  },
  {
    id: "acc-2",
    cpfCnpjCliente: "284.910.458-72",
    tipo: "poupanca",
    saldo: 2140800,
    limiteCredito: 500000,
    creditoDisponivel: 500000,
  },
  {
    id: "acc-3",
    cpfCnpjCliente: "18.492.394/0001-92",
    tipo: "corrente",
    saldo: 7200000,
    limiteCredito: 5000000,
    creditoDisponivel: 4200000,
  },
  {
    id: "acc-4",
    cpfCnpjCliente: "18.492.394/0001-92",
    tipo: "poupanca",
    saldo: 5250000,
    limiteCredito: 2000000,
    creditoDisponivel: 2000000,
  },
  {
    id: "acc-5",
    cpfCnpjCliente: "319.482.188-44",
    tipo: "corrente",
    saldo: 650000,
    limiteCredito: 300000,
    creditoDisponivel: 300000,
  },
  {
    id: "acc-6",
    cpfCnpjCliente: "319.482.188-44",
    tipo: "poupanca",
    saldo: 3500000,
    limiteCredito: 1200000,
    creditoDisponivel: 1200000,
  },
  {
    id: "acc-7",
    cpfCnpjCliente: "512.980.281-18",
    tipo: "corrente",
    saldo: 780000,
    limiteCredito: 200000,
    creditoDisponivel: 185000,
  },
  {
    id: "acc-8",
    cpfCnpjCliente: "229.843.918-02",
    tipo: "corrente",
    saldo: 2100000,
    limiteCredito: 1000000,
    creditoDisponivel: 1000000,
  },
  {
    id: "acc-9",
    cpfCnpjCliente: "229.843.918-02",
    tipo: "poupanca",
    saldo: 4200000,
    limiteCredito: 1000000,
    creditoDisponivel: 1000000,
  },
  {
    id: "acc-10",
    cpfCnpjCliente: "09.112.598/0001-41",
    tipo: "corrente",
    saldo: 3450000,
    limiteCredito: 4000000,
    creditoDisponivel: 3100000,
  },
  {
    id: "acc-11",
    cpfCnpjCliente: "199.340.512-88",
    tipo: "corrente",
    saldo: 315000,
    limiteCredito: 150000,
    creditoDisponivel: 150000,
  },
  {
    id: "acc-12",
    cpfCnpjCliente: "401.882.938-10",
    tipo: "poupanca",
    saldo: 8900000,
    limiteCredito: 2500000,
    creditoDisponivel: 2500000,
  },
  {
    id: "acc-13",
    cpfCnpjCliente: "26.848.119/0001-88",
    tipo: "corrente",
    saldo: 1980000,
    limiteCredito: 1500000,
    creditoDisponivel: 1200000,
  },
  {
    id: "acc-14",
    cpfCnpjCliente: "381.729.048-52",
    tipo: "corrente",
    saldo: 245000,
    limiteCredito: 100000,
    creditoDisponivel: 100000,
  },
];

export function formatCurrency(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString("pt-BR", { timeZone: "UTC" });
}

export function getInitials(nome: string): string {
  return (
    nome
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "CL"
  );
}

export function formatCodigoAgencia(codigo: number): string {
  return String(codigo).padStart(4, "0");
}
