import { Agencia, Cliente, ClienteComRelacoes, Conta } from "@/types/client";

// Clientes API
export async function getClients() {
  const url =
    "https://docs.google.com/spreadsheets/d/1LkyaeCgiyaIN1IxXnbZQPmVMIcht3PIxMDUXHsvczK0/gviz/tq?tqx=out:csv&sheet=clientes";
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const csvText = await response.text();
    const rawRecords = parseCsvToObjects(csvText);
    const clientes = mapRecordsToClients(rawRecords);

    return { data: clientes, error: null };
  } catch (error) {
    throw new Error(getErrorMenssage(error));
  }
}

// Contas API
export async function getContas() {
  const url =
    "https://docs.google.com/spreadsheets/d/1LkyaeCgiyaIN1IxXnbZQPmVMIcht3PIxMDUXHsvczK0/gviz/tq?tqx=out:csv&sheet=contas";
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const csvText = await response.text();
    const rawRecords = parseCsvToObjects(csvText);
    const contas = mapRecordsToContas(rawRecords);

    return { data: contas, error: null };
  } catch (error) {
    throw new Error(getErrorMenssage(error));
  }
}

// Agências API
export async function getAgencias() {
  const url =
    "https://docs.google.com/spreadsheets/d/1LkyaeCgiyaIN1IxXnbZQPmVMIcht3PIxMDUXHsvczK0/gviz/tq?tqx=out:csv&sheet=agencias";
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const csvText = await response.text();
    const rawRecords = parseCsvToObjects(csvText);
    const agencias = mapRecordsToAgencias(rawRecords);

    return { data: agencias, error: null };
  } catch (error) {
    throw new Error(getErrorMenssage(error));
  }
}

function getErrorMenssage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === "string") {
    return error;
  }
  return "Ocorreu um erro inesperado";
}

function parseCsvToObjects(csvText: string): Record<string, string>[] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentValue = "";
  let insideQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const char = csvText[i];
    const nextChar = csvText[i + 1];

    if (char === '"') {
      if (insideQuotes && nextChar === '"') {
        currentValue += '"';
        i++;
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (char === "," && !insideQuotes) {
      currentRow.push(currentValue.trim());
      currentValue = "";
    } else if (
      (char === "\n" || (char === "\r" && nextChar === "\n")) &&
      !insideQuotes
    ) {
      if (char === "\r") i++;
      currentRow.push(currentValue.trim());
      rows.push(currentRow);
      currentRow = [];
      currentValue = "";
    } else if (char === "\r" && !insideQuotes) {
      currentRow.push(currentValue.trim());
      rows.push(currentRow);
      currentRow = [];
      currentValue = "";
    } else {
      currentValue += char;
    }
  }

  if (currentValue.length > 0 || currentRow.length > 0) {
    currentRow.push(currentValue.trim());
    rows.push(currentRow);
  }

  const nonEmptyRows = rows.filter((row) => row.some((cell) => cell !== ""));
  if (nonEmptyRows.length < 2) return [];

  const headers = nonEmptyRows[0].map((h) => h.trim());

  return nonEmptyRows.slice(1).map((row) => {
    const record: Record<string, string> = {};
    headers.forEach((header, index) => {
      record[header] = row[index] ?? "";
    });
    return record;
  });
}

// Chamada de getClients, getContas e getAgencias para o frontend
export async function getClientesCompletos() {
  const [clientsRes, accountsRes, agenciesRes] = await Promise.all([
    getClients(),
    getContas(),
    getAgencias(),
  ]);

  if (clientsRes.error || accountsRes.error || agenciesRes.error) {
    return {
      data: null,
      error:
        clientsRes.error ||
        accountsRes.error ||
        agenciesRes.error ||
        "Erro ao carregar dados.",
    };
  }

  const linked = linkClientsData(
    clientsRes.data ?? [],
    accountsRes.data ?? [],
    agenciesRes.data ?? [],
  );

  return { data: linked, error: null };
}

// Componentes Utilizados para o processamento de dados dos Clientes
export function mapRecordsToClients(
  records: Record<string, string>[],
): Cliente[] {
  return records
    .map((record, index) => {
      const cpfCnpj = (record.cpfCnpj ?? "").trim();
      const rg = (record.rg ?? "").trim();
      const dataNascimento = (record.dataNascimento ?? "").trim();
      const nome = (record.nome ?? "").trim();
      const nomeSocial = (record.nomeSocial ?? "").trim();
      const email = (record.email ?? "").trim();
      const endereco = (record.endereco ?? "").trim();
      const rendaAnual = (record.rendaAnual ?? "").trim();
      const patrimonio = (record.patrimonio ?? "").trim();
      const estadoCivil = (record.estadoCivil ?? "").trim();
      const codigoAgencia = (record.codigoAgencia ?? "").trim();

      const cliente: Cliente = {
        id: (record.id ?? "").trim() || String(index + 1),
        cpfCnpj: formatCpfCnpj(cpfCnpj),
        rg,
        dataNascimento: formatDateToBR(dataNascimento),
        nome,
        nomeSocial,
        email,
        endereco,
        rendaAnual: toSafeNumber(rendaAnual),
        patrimonio: toSafeNumber(patrimonio),
        estadoCivil,
        codigoAgencia,
      };

      return cliente;
    })
    .filter(
      (client) =>
        client.cpfCnpj ||
        client.rg ||
        client.dataNascimento ||
        client.nome ||
        client.nomeSocial ||
        client.email ||
        client.endereco ||
        client.rendaAnual ||
        client.patrimonio ||
        client.estadoCivil ||
        client.codigoAgencia,
    );
}

function parseIsoDate(isoDate: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);

  const date = new Date(year, monthIndex, day);

  const isValid =
    !Number.isNaN(date.getTime()) &&
    date.getFullYear() === year &&
    date.getMonth() === monthIndex &&
    date.getDate() === day;

  return isValid ? date : null;
}

function formatDateToBR(isoDate: string): string {
  const date = parseIsoDate(isoDate);
  if (!date) return "—";

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}

// Componentes Utilizados para o processamento de dados das Contas
export function mapRecordsToContas(records: Record<string, string>[]): Conta[] {
  return records
    .map((record, index) => {
      const cpfCnpjCliente = (record.cpfCnpjCliente ?? "").trim();
      const tipo = (record.tipo ?? "").trim();
      const saldo = (record.saldo ?? "").trim();
      const limiteCredito = (record.limiteCredito ?? "").trim();
      const creditoDisponivel = (record.creditoDisponivel ?? "").trim();

      const contas: Conta = {
        id: (record.id ?? "").trim() || String(index + 1),
        cpfCnpjCliente: formatCpfCnpj(cpfCnpjCliente),
        tipo,
        saldo: toSafeNumber(saldo),
        limiteCredito: toSafeNumber(limiteCredito),
        creditoDisponivel: toSafeNumber(creditoDisponivel),
      };

      return contas;
    })
    .filter(
      (client) =>
        client.cpfCnpjCliente ||
        client.tipo ||
        client.saldo ||
        client.limiteCredito ||
        client.creditoDisponivel,
    );
}

// Componentes Utilizados para o processamento de dados das Agências
export function mapRecordsToAgencias(
  records: Record<string, string>[],
): Agencia[] {
  return records
    .map((record, index) => {
      const codigo = (record.codigo ?? "").trim();
      const nome = (record.nome ?? "").trim();
      const endereco = (record.endereco ?? "").trim();

      const agencias: Agencia = {
        id: (record.id ?? "").trim() || String(index + 1),
        codigo,
        nome,
        endereco,
      };

      return agencias;
    })
    .filter((client) => client.codigo || client.nome || client.endereco);
}

// Funções gerais

export function toSafeNumber(raw: string): number {
  const num = Number(raw.trim());
  return Number.isFinite(num) ? num : 0;
}

export function formatBalanceBR(value: number, withPrefix = false): string {
  const safeValue = Number.isFinite(value) ? value : 0;
  const formatted = safeValue.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return withPrefix ? `R$ ${formatted}` : formatted;
}

export function formatCpfCnpj(rawDocument: string): string {
  const digits = rawDocument.replace(/\D/g, "");

  if (digits.length === 11) {
    return digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
  }

  if (digits.length === 14) {
    return digits.replace(
      /(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/,
      "$1.$2.$3/$4-$5",
    );
  }

  return rawDocument.trim() || "—";
}

export function linkClientsData(
  clientes: Cliente[],
  conta: Conta[],
  agencia: Agencia[],
): ClienteComRelacoes[] {
  const agencyByCode = new Map<string, Agencia>();
  for (const itemAgencia of agencia) {
    const codeKey = itemAgencia.codigo ?? "";
    if (codeKey) {
      agencyByCode.set(codeKey, itemAgencia);
    }
  }

  const accountsByDocument = new Map<string, Conta[]>();
  for (const itemConta of conta) {
    const docKey = itemConta.cpfCnpjCliente ?? "";
    if (!docKey) continue;

    const currentList = accountsByDocument.get(docKey) ?? [];
    currentList.push(itemConta);
    accountsByDocument.set(docKey, currentList);
  }

  return clientes.map((client) => {
    const codeKey = client.codigoAgencia ?? "";
    const agenciaEncontrada = codeKey
      ? (agencyByCode.get(codeKey) ?? null)
      : null;

    const clientAccounts = accountsByDocument.get(client.cpfCnpj ?? "") ?? [];

    return {
      ...client,
      agencia: agenciaEncontrada,
      conta: clientAccounts,
    };
  });
}
