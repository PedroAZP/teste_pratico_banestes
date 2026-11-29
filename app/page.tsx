"use client";

import React, { useState, useMemo, useEffect } from "react";
import { VerdeBankHeader } from "@/components/verdebank-header";
import { KPICards } from "@/components/kpi-cards";
import { ClientModal } from "@/components/client-modal";
import { ClientDetailsModal } from "@/components/client-details-modal";
import { ClientPdfDossier } from "@/components/client-pdf-dossier";
import { DataTable } from "@/components/clients-data-table/data-table";
import { getClientColumns } from "@/components/clients-data-table/columns";
import { Agencia, Cliente, ClienteComRelacoes, Conta } from "@/types/client";
import { getClientesCompletos, getAgencias, getContas } from "@/lib/api";
import { useInMemoryClients } from "@/components/in-memory-clients-provider";

export default function Home() {
  const { clientesEmMemoria, contasEmMemoria, adicionarClienteEmMemoria } =
    useInMemoryClients();

  const [clientesApi, setClientesApi] = useState<ClienteComRelacoes[]>([]);
  const [agencias, setAgencias] = useState<Agencia[]>([]);
  const [contasApi, setContasApi] = useState<Conta[]>([]);
  const [erro, setErro] = useState<string | null>(null);
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [viewCliente, setViewCliente] = useState<ClienteComRelacoes | null>(
    null,
  );
  const [clienteForPdf, setClienteForPdf] = useState<ClienteComRelacoes | null>(
    null,
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.removeItem("verdebank_clientes");
      localStorage.removeItem("verdebank_clientes_memoria");
      localStorage.removeItem("verdebank_contas_memoria");
    } catch {
      // Ignore storage errors
    }

    async function carregar() {
      const [clientesRes, agenciasRes, contasRes] = await Promise.all([
        getClientesCompletos(),
        getAgencias(),
        getContas(),
      ]);

      if (clientesRes.error) {
        setErro(clientesRes.error);
        return;
      }

      setErro(null);
      setClientesApi(clientesRes.data ?? []);
      setAgencias(agenciasRes.data ?? []);
      setContasApi(contasRes.data ?? []);
    }

    carregar();
  }, []);

  const clientes = useMemo(
    () => [...clientesEmMemoria, ...clientesApi],
    [clientesEmMemoria, clientesApi],
  );

  const contas = useMemo(
    () => [...contasEmMemoria, ...contasApi],
    [contasEmMemoria, contasApi],
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleSaveClient = (
    novoCliente: Cliente,
    tipoConta: "corrente" | "poupanca",
  ) => {
    const agenciaEncontrada =
      agencias.find((a) => a.codigo === novoCliente.codigoAgencia) ?? null;

    const novaConta: Conta = {
      id: `conta-${Date.now()}`,
      cpfCnpjCliente: novoCliente.cpfCnpj,
      tipo: tipoConta,
      saldo: 0,
      limiteCredito: 0,
      creditoDisponivel: 0,
    };

    const contasDoCliente = contas.filter(
      (c) =>
        c.cpfCnpjCliente.replace(/\D/g, "") ===
        novoCliente.cpfCnpj.replace(/\D/g, ""),
    );

    const clienteComRelacoes: ClienteComRelacoes = {
      ...novoCliente,
      agencia: agenciaEncontrada,
      conta: [novaConta, ...contasDoCliente],
    };

    adicionarClienteEmMemoria(clienteComRelacoes, novaConta);
    showToast(`Cliente ${novoCliente.nome} cadastrado com sucesso!`);
  };

  const handleGeneratePdf = (cliente: ClienteComRelacoes) => {
    setClienteForPdf(cliente);
    setTimeout(() => {
      window.print();
    }, 50);
  };

  const columns = useMemo(() => {
    return getClientColumns({
      agencias,
      contas,
      onViewSummary: (cliente) => setViewCliente(cliente),
      onGeneratePdf: handleGeneratePdf,
    });
  }, [agencias, contas]);

  return (
    <div className="min-h-screen bg-[#f3f5f8] text-slate-900 flex flex-col font-sans">
      <VerdeBankHeader />

      <main className="flex-1 w-full max-w-380 mx-auto px-4 sm:px-6 py-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <h1 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight flex items-center gap-3">
            Gestão de Clientes
          </h1>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#eef4ff] text-[#2563eb] border border-[#dbeafe] w-fit shadow-2xs">
            {clientes.length} Clientes Cadastrados
          </span>
        </div>

        {erro && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {erro}
          </div>
        )}

        <KPICards
          totalClientes={clientes.length}
          totalAgencias={agencias.length}
          totalContas={contas.length}
        />

        <DataTable
          columns={columns}
          data={clientes}
          agencias={agencias}
          onOpenNewClientModal={() => setIsClientModalOpen(true)}
        />
      </main>

      <ClientModal
        open={isClientModalOpen}
        onOpenChange={setIsClientModalOpen}
        onSave={handleSaveClient}
        agencias={agencias}
      />

      <ClientDetailsModal
        open={!!viewCliente}
        onOpenChange={(open) => !open && setViewCliente(null)}
        cliente={viewCliente}
        agencia={viewCliente?.agencia ?? null}
        contas={viewCliente?.conta ?? []}
      />

      <ClientPdfDossier
        cliente={clienteForPdf}
        agencia={clienteForPdf?.agencia ?? null}
        contas={clienteForPdf?.conta ?? []}
      />

      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-lg shadow-xl text-xs flex items-center gap-2 animate-in slide-in-from-bottom-5">
          <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
