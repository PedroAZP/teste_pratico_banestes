"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ClienteComRelacoes } from "@/types/client";
import { VerdeBankHeader } from "@/components/verdebank-header";
import { ClientPdfDossier } from "@/components/client-pdf-dossier";
import {
  ArrowLeft,
  FileDown,
  Wallet,
  CreditCard,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import { formatBalanceBR, getClientesCompletos } from "@/lib/api";
import { useInMemoryClients } from "@/components/in-memory-clients-provider";

export default function ClientProfilePage() {
  const params = useParams();
  const clientId = params?.id as string;
  const { clientesEmMemoria } = useInMemoryClients();

  const [clientesApi, setClientesApi] = useState<ClienteComRelacoes[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    async function carregar() {
      try {
        const { data, error } = await getClientesCompletos();
        if (error) {
          if (clientesEmMemoria.length === 0) setErro(error);
          return;
        }
        setClientesApi(data ?? []);
      } catch (err) {
        if (clientesEmMemoria.length === 0) {
          setErro(
            err instanceof Error ? err.message : "Erro ao carregar cliente.",
          );
        }
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, [clientesEmMemoria.length]);

  const clientes = useMemo(
    () => [...clientesEmMemoria, ...clientesApi],
    [clientesEmMemoria, clientesApi],
  );

  const cliente = useMemo(() => {
    if (clientes.length === 0) return null;
    return (
      clientes.find((c) => c.id === clientId) ||
      clientes.find((c) =>
        c.nome.toLowerCase().includes((clientId || "").toLowerCase()),
      ) ||
      clientes[0]
    );
  }, [clientes, clientId]);

  const saldoTotal = useMemo(
    () => (cliente ? cliente.conta.reduce((sum, c) => sum + c.saldo, 0) : 0),
    [cliente],
  );

  const creditoDisponivelTotal = useMemo(
    () =>
      cliente
        ? cliente.conta.reduce((sum, c) => sum + c.creditoDisponivel, 0)
        : 0,
    [cliente],
  );

  function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "CL";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handlePrintDossier = () => {
    showToast("Gerando dossiê cadastral em PDF...");
    window.print();
  };

  if (carregando) {
    return (
      <div className="min-h-screen bg-[#f3f5f8] text-slate-900 flex flex-col font-sans">
        <VerdeBankHeader />
        <main className="flex-1 w-full max-w-380 mx-auto px-4 sm:px-6 py-10">
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
            Carregando dados do cliente...
          </div>
        </main>
      </div>
    );
  }

  if (erro || !cliente) {
    return (
      <div className="min-h-screen bg-[#f3f5f8] text-slate-900 flex flex-col font-sans">
        <VerdeBankHeader />
        <main className="flex-1 w-full max-w-380 mx-auto px-4 sm:px-6 py-10 space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4 text-slate-400" />
            <span>Voltar para o Início</span>
          </Link>
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-red-600">
            {erro || "Cliente não encontrado."}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f3f5f8] text-slate-900 flex flex-col font-sans">
      <VerdeBankHeader />

      <main className="flex-1 w-full max-w-380 mx-auto px-4 sm:px-6 py-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Link
              href="/"
              className="flex items-center gap-1.5 font-medium text-slate-600 hover:text-slate-900 transition hover:underline"
            >
              <ArrowLeft className="w-4 h-4 text-slate-400" />
              <span>Voltar para o Início</span>
            </Link>
            <span className="text-slate-300">/</span>
            <span className="font-bold text-slate-900 tracking-tight text-base sm:text-lg">
              {cliente.nome}
            </span>
          </div>

          <button
            onClick={handlePrintDossier}
            className="flex items-center gap-2 px-4 py-2 bg-[#0b1728] hover:bg-slate-800 text-white rounded-lg text-xs font-semibold shadow-xs transition cursor-pointer self-start sm:self-auto"
          >
            <FileDown className="w-4 h-4 text-emerald-400" />
            <span>Emitir PDF</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT COLUMN: CLIENTE & AGÊNCIA */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs p-5 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-[#0b1728] text-white flex items-center justify-center font-bold text-lg shadow-xs shrink-0">
                  {getInitials(cliente.nome)}
                </div>

                <div className="flex flex-col min-w-0">
                  <h2 className="text-lg font-bold text-slate-900 leading-tight truncate">
                    {cliente.nome}
                  </h2>
                  {cliente.nomeSocial && (
                    <p className="text-xs text-slate-500 mt-0.5 truncate">
                      Nome Social: {cliente.nomeSocial}
                    </p>
                  )}
                </div>
              </div>

              {/* 1. Identificação */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  1. Identificação
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[11px] text-slate-400 block">
                      CPF / CNPJ
                    </span>
                    <span className="font-semibold text-slate-900 font-mono text-xs">
                      {cliente.cpfCnpj}
                    </span>
                    <span className="text-[11px] text-slate-400 block mt-2">
                      Data de Nascimento
                    </span>
                    <span className="font-medium text-slate-800 text-xs">
                      {cliente.dataNascimento}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] text-slate-400 block">RG</span>
                    <span className="font-semibold text-slate-900 font-mono text-xs">
                      {cliente.rg || "-"}
                    </span>
                    <span className="text-[11px] text-slate-400 block mt-2">
                      Estado Civil
                    </span>
                    <span className="font-medium text-slate-800 text-xs">
                      {cliente.estadoCivil}
                    </span>
                  </div>
                </div>
              </div>

              {/* 2. Contato & Endereço */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  2. Contato &amp; Endereço
                </p>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-[11px] text-slate-400 block">
                      E-mail
                    </span>
                    <span className="font-medium text-slate-900 break-all">
                      {cliente.email}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] text-slate-400 block">
                      Endereço
                    </span>
                    <span className="font-medium text-slate-800 leading-relaxed block">
                      {cliente.endereco}
                    </span>
                  </div>
                </div>
              </div>

              {/* 3. Capacidade Financeira */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  3. Capacidade Financeira
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-50/90 rounded-xl border border-slate-200/80">
                    <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">
                      Renda Anual
                    </span>
                    <p className="text-sm font-bold text-slate-900 mt-1">
                      {formatBalanceBR(cliente.rendaAnual, true)}
                    </p>
                  </div>

                  <div className="p-3 bg-sky-50/70 rounded-xl border border-sky-100">
                    <span className="text-[10px] font-semibold text-sky-800 uppercase tracking-wider block">
                      Patrimônio
                    </span>
                    <p className="text-sm font-bold text-sky-950 mt-1">
                      {formatBalanceBR(cliente.patrimonio, true)}
                    </p>
                  </div>
                </div>
              </div>

              {/* 4. Agência Vinculada */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  4. Agência Vinculada
                </p>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-[#0b1728] text-white">
                  <Landmark className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <span className="text-xs font-semibold block">
                      Ag. {cliente.codigoAgencia}
                      {cliente.agencia?.codigo
                        ? ` - ${cliente.agencia.nome}`
                        : ""}
                    </span>
                    {cliente.agencia && (
                      <span className="text-[11px] text-slate-300 block mt-0.5">
                        {cliente.agencia.endereco}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: CONTAS */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs p-5 flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                    SALDO TOTAL EM CONTAS
                  </p>
                  <p className="text-2xl font-bold text-slate-900 tracking-tight">
                    {formatBalanceBR(saldoTotal, true)}
                  </p>
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600">
                  <Wallet className="w-5 h-5 stroke-[1.8]" />
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs p-5 flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                    CRÉDITO DISPONÍVEL TOTAL
                  </p>
                  <p className="text-2xl font-bold text-slate-900 tracking-tight">
                    {formatBalanceBR(creditoDisponivelTotal, true)}
                  </p>
                </div>
                <div className="p-2.5 rounded-lg bg-sky-50 text-sky-600">
                  <ShieldCheck className="w-5 h-5 stroke-[1.8]" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                Contas Vinculadas
              </h3>
              <span className="px-2 py-0.5 rounded-md bg-[#0b1728] text-white text-[11px] font-semibold">
                {cliente.conta.length}
              </span>
            </div>

            <div className="space-y-4">
              {cliente.conta.length === 0 ? (
                <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-400 text-xs">
                  Nenhuma conta vinculada a este cliente.
                </div>
              ) : (
                cliente.conta.map((conta) => (
                  <div
                    key={conta.id}
                    className="bg-white rounded-xl border border-slate-200/90 shadow-xs overflow-hidden transition hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50/50">
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-md bg-[#0b1728] text-white">
                          <CreditCard className="w-4 h-4" />
                        </div>
                        <span className="font-bold text-slate-900 text-sm">
                          {conta.tipo === "corrente"
                            ? "Conta Corrente"
                            : "Conta Poupança"}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                            conta.tipo === "corrente"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-sky-100 text-sky-800"
                          }`}
                        >
                          {conta.tipo === "corrente" ? "corrente" : "poupanca"}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 p-4 gap-4 text-xs">
                      <div className="space-y-1">
                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                          SALDO
                        </span>
                        <p className="text-xl font-bold text-emerald-600 tracking-tight">
                          {formatBalanceBR(conta.saldo, true)}
                        </p>
                      </div>

                      <div className="sm:pl-4 space-y-1">
                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                          LIMITE DE CRÉDITO
                        </span>
                        <p className="text-lg font-bold text-slate-900 tracking-tight">
                          {formatBalanceBR(conta.limiteCredito, true)}
                        </p>
                      </div>

                      <div className="sm:pl-4 space-y-1">
                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                          CRÉDITO DISPONÍVEL
                        </span>
                        <p className="text-lg font-bold text-slate-900 tracking-tight">
                          {formatBalanceBR(conta.creditoDisponivel, true)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      <ClientPdfDossier
        cliente={cliente}
        agencia={cliente.agencia}
        contas={cliente.conta}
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
