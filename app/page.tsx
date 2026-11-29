"use client";

import React, { useState, useMemo, useEffect } from "react";
import { VerdeBankHeader } from "@/components/verdebank-header";
import { KPICards } from "@/components/kpi-cards";
import { ClientModal } from "@/components/client-modal";
import { ClientDetailsModal } from "@/components/client-details-modal";
import { ClientPdfDossier } from "@/components/client-pdf-dossier";
import { DataTable } from "@/components/clients-data-table/data-table";
import { getClientColumns } from "@/components/clients-data-table/columns";
import { AGENCIAS_DATA, CLIENTES_DATA, CONTAS_DATA } from "@/data/clients";
import { Cliente } from "@/types/client";

const STORAGE_KEY = "verdebank_clientes";

export default function Home() {
  const [clientes, setClientes] = useState<Cliente[]>(CLIENTES_DATA);
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [viewCliente, setViewCliente] = useState<Cliente | null>(null);
  const [clienteForPdf, setClienteForPdf] = useState<Cliente | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Cliente[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setClientes(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleSaveClient = (cliente: Cliente) => {
    setClientes((prev) => {
      const updated = [cliente, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
    showToast(`Cliente ${cliente.nome} cadastrado com sucesso!`);
  };

  const handleGeneratePdf = (cliente: Cliente) => {
    setClienteForPdf(cliente);
    setTimeout(() => {
      window.print();
    }, 50);
  };

  const columns = useMemo(() => {
    return getClientColumns({
      agencias: AGENCIAS_DATA,
      contas: CONTAS_DATA,
      onViewSummary: (cliente) => setViewCliente(cliente),
      onGeneratePdf: handleGeneratePdf,
    });
  }, []);

  const viewAgencia = useMemo(
    () =>
      viewCliente
        ? AGENCIAS_DATA.find((a) => a.codigo === viewCliente.codigoAgencia)
        : undefined,
    [viewCliente],
  );

  const viewContas = useMemo(
    () =>
      viewCliente
        ? CONTAS_DATA.filter((c) => c.cpfCnpjCliente === viewCliente.cpfCnpj)
        : [],
    [viewCliente],
  );

  const pdfAgencia = useMemo(
    () =>
      clienteForPdf
        ? AGENCIAS_DATA.find((a) => a.codigo === clienteForPdf.codigoAgencia)
        : undefined,
    [clienteForPdf],
  );

  const pdfContas = useMemo(
    () =>
      clienteForPdf
        ? CONTAS_DATA.filter((c) => c.cpfCnpjCliente === clienteForPdf.cpfCnpj)
        : [],
    [clienteForPdf],
  );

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

        <KPICards
          totalClientes={clientes.length}
          totalAgencias={AGENCIAS_DATA.length}
          totalContas={CONTAS_DATA.length}
        />

        <DataTable
          columns={columns}
          data={clientes}
          agencias={AGENCIAS_DATA}
          onOpenNewClientModal={() => setIsClientModalOpen(true)}
        />
      </main>

      <ClientModal
        open={isClientModalOpen}
        onOpenChange={setIsClientModalOpen}
        onSave={handleSaveClient}
      />

      <ClientDetailsModal
        open={!!viewCliente}
        onOpenChange={(open) => !open && setViewCliente(null)}
        cliente={viewCliente}
        agencia={viewAgencia}
        contas={viewContas}
      />

      <ClientPdfDossier
        cliente={clienteForPdf}
        agencia={pdfAgencia}
        contas={pdfContas}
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
