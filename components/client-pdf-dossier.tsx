"use client";

import React from "react";
import { Agencia, Cliente, Conta } from "@/types/client";
import {
  formatCodigoAgencia,
  formatCurrency,
  formatDate,
} from "@/data/clients";

interface ClientPdfDossierProps {
  cliente: Cliente | null;
  agencia?: Agencia;
  contas: Conta[];
}

export function ClientPdfDossier({
  cliente,
  agencia,
  contas,
}: ClientPdfDossierProps) {
  if (!cliente) return null;

  const issueDate = new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  const issueTime = new Date().toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const saldoTotal = contas.reduce((sum, c) => sum + c.saldo, 0);
  const limiteTotal = contas.reduce((sum, c) => sum + c.limiteCredito, 0);

  return (
    <div
      id="client-pdf-printable"
      className="p-8 max-w-4xl mx-auto bg-white text-slate-900 font-sans print:block"
    >
      <div className="flex items-start justify-between border-b-2 border-emerald-800 pb-5 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#065f46] flex items-center justify-center text-white font-bold text-lg">
            VB
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-none">
              Verde<span className="text-emerald-700">Bank</span> Institutional
            </h1>
            <p className="text-[10px] font-semibold text-emerald-800 uppercase tracking-widest mt-1">
              Dossiê Cadastral do Cliente
            </p>
          </div>
        </div>

        <div className="text-right text-[11px] text-slate-500">
          <p className="font-mono font-semibold text-slate-800">
            ID: {cliente.id}
          </p>
          <p>
            Emissão: {issueDate} às {issueTime}
          </p>
        </div>
      </div>

      {/* 1. Identificação */}
      <div className="border border-slate-200 rounded-lg overflow-hidden mb-5">
        <div className="bg-slate-100/80 px-4 py-2 border-b border-slate-200 text-[11px] font-bold text-slate-700 uppercase tracking-wider">
          1. Identificação
        </div>
        <div className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="col-span-2">
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              Nome
            </span>
            <span className="font-bold text-slate-900 text-sm">
              {cliente.nome}
            </span>
          </div>
          <div className="col-span-2">
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              Nome Social
            </span>
            <span className="font-medium text-slate-800">
              {cliente.nomeSocial || "-"}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              CPF / CNPJ
            </span>
            <span className="font-mono font-semibold text-slate-900">
              {cliente.cpfCnpj}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              RG
            </span>
            <span className="font-mono font-semibold text-slate-900">
              {cliente.rg || "-"}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              Data de Nascimento
            </span>
            <span className="font-medium text-slate-900">
              {formatDate(cliente.dataNascimento)}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              Estado Civil
            </span>
            <span className="font-medium text-slate-900">
              {cliente.estadoCivil}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Contato, Endereço & Agência */}
      <div className="border border-slate-200 rounded-lg overflow-hidden mb-5">
        <div className="bg-slate-100/80 px-4 py-2 border-b border-slate-200 text-[11px] font-bold text-slate-700 uppercase tracking-wider">
          2. Contato, Endereço &amp; Agência
        </div>
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              E-mail
            </span>
            <span className="font-medium text-slate-900">{cliente.email}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              Agência
            </span>
            <span className="font-semibold text-slate-900">
              Ag. {formatCodigoAgencia(cliente.codigoAgencia)}
              {agencia ? ` - ${agencia.nome}` : ""}
            </span>
            {agencia && (
              <span className="text-[10px] text-slate-500 block">
                {agencia.endereco}
              </span>
            )}
          </div>
          <div className="sm:col-span-2 pt-2 border-t border-slate-100">
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              Endereço
            </span>
            <span className="font-medium text-slate-800">
              {cliente.endereco}
            </span>
          </div>
        </div>
      </div>

      {/* 3. Capacidade Financeira */}
      <div className="border border-slate-200 rounded-lg overflow-hidden mb-5">
        <div className="bg-slate-100/80 px-4 py-2 border-b border-slate-200 text-[11px] font-bold text-slate-700 uppercase tracking-wider">
          3. Capacidade Financeira
        </div>
        <div className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              Renda Anual
            </span>
            <span className="font-bold text-slate-900 text-sm">
              {formatCurrency(cliente.rendaAnual)}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              Patrimônio
            </span>
            <span className="font-bold text-slate-900 text-sm">
              {formatCurrency(cliente.patrimonio)}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              Saldo Total em Contas
            </span>
            <span className="font-bold text-emerald-700 text-sm">
              {formatCurrency(saldoTotal)}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              Limite de Crédito Total
            </span>
            <span className="font-bold text-slate-900 text-sm">
              {formatCurrency(limiteTotal)}
            </span>
          </div>
        </div>
      </div>

      {/* 4. Contas */}
      <div className="border border-slate-200 rounded-lg overflow-hidden mb-6">
        <div className="bg-slate-100/80 px-4 py-2 border-b border-slate-200 text-[11px] font-bold text-slate-700 uppercase tracking-wider">
          4. Contas Vinculadas ({contas.length})
        </div>
        <div className="p-0">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-semibold text-slate-500 uppercase">
                <th className="py-2 px-3">ID</th>
                <th className="py-2 px-3">Tipo</th>
                <th className="py-2 px-3 text-right">Saldo</th>
                <th className="py-2 px-3 text-right">Limite de Crédito</th>
                <th className="py-2 px-3 text-right">Crédito Disponível</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {contas.length > 0 ? (
                contas.map((conta) => (
                  <tr key={conta.id}>
                    <td className="py-2 px-3 font-mono text-slate-600">
                      {conta.id}
                    </td>
                    <td className="py-2 px-3 font-medium text-slate-900">
                      {conta.tipo === "corrente" ? "Corrente" : "Poupança"}
                    </td>
                    <td className="py-2 px-3 text-right font-mono font-semibold text-emerald-700">
                      {formatCurrency(conta.saldo)}
                    </td>
                    <td className="py-2 px-3 text-right font-mono text-slate-800">
                      {formatCurrency(conta.limiteCredito)}
                    </td>
                    <td className="py-2 px-3 text-right font-mono text-slate-800">
                      {formatCurrency(conta.creditoDisponivel)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="py-4 px-3 text-center text-slate-400"
                  >
                    Nenhuma conta vinculada a este cliente.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200 text-[10px] text-slate-500 flex justify-between">
        <span>VerdeBank Institutional</span>
        <span>Documento gerado em {issueDate}</span>
      </div>
    </div>
  );
}
