"use client";

import { useState } from "react";
import Link from "next/link";
import { Column, ColumnDef } from "@tanstack/react-table";
import { Agencia, Cliente, Conta } from "@/types/client";
import { formatCodigoAgencia, getInitials } from "@/data/clients";
import { Badge } from "@/components/ui/badge";
import {
  ArrowUpDown,
  MoreVertical,
  User,
  FileText,
  FileDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

interface ActionCellProps {
  cliente: Cliente;
  onViewSummary: (cliente: Cliente) => void;
  onGeneratePdf: (cliente: Cliente) => void;
}

function ActionCell({
  cliente,
  onViewSummary,
  onGeneratePdf,
}: ActionCellProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-flex items-center justify-end text-slate-400">
      <button
        title="Mais Opções"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
        className="p-1.5 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition cursor-pointer"
      >
        <MoreVertical className="w-4 h-4" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-20 cursor-default"
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(false);
            }}
          />
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-full mt-1 w-44 bg-white border border-slate-200 rounded-xl shadow-lg z-30 py-1.5 text-left animate-in fade-in-50 zoom-in-95 divide-y divide-slate-100"
          >
            <div className="py-1">
              <Link
                href={`/cliente/${cliente.id}`}
                onClick={() => setIsOpen(false)}
                className="w-full px-3 py-2 text-xs text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 flex items-center gap-2.5 transition cursor-pointer font-medium"
              >
                <User className="w-3.5 h-3.5 text-emerald-600" />
                <span>Ver Usuário</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onViewSummary(cliente);
                }}
                className="w-full px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2.5 transition cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-slate-500" />
                <span>Ver Resumo</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onGeneratePdf(cliente);
                }}
                className="w-full px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2.5 transition cursor-pointer"
              >
                <FileDown className="w-3.5 h-3.5 text-slate-500" />
                <span>Gerar PDF</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function SortableColumnHeader({
  label,
  column,
}: {
  label: string;
  column: Column<Cliente>;
}) {
  const sorted = column.getIsSorted();

  const handleClick = () => {
    if (!sorted) {
      column.toggleSorting(false);
    } else if (sorted === "asc") {
      column.toggleSorting(true);
    } else {
      column.clearSorting();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex items-center gap-1 font-semibold text-[11px] text-slate-500 uppercase tracking-wider hover:text-slate-800 transition cursor-pointer"
    >
      <span>{label}</span>
      {sorted === "asc" ? (
        <ArrowUp className="w-3 h-3 text-emerald-600" />
      ) : sorted === "desc" ? (
        <ArrowDown className="w-3 h-3 text-emerald-600" />
      ) : (
        <ArrowUpDown className="w-3 h-3 text-slate-400" />
      )}
    </button>
  );
}

export function getClientColumns({
  agencias,
  contas,
  onViewSummary,
  onGeneratePdf,
}: {
  agencias: Agencia[];
  contas: Conta[];
  onViewSummary: (cliente: Cliente) => void;
  onGeneratePdf: (cliente: Cliente) => void;
}): ColumnDef<Cliente>[] {
  return [
    {
      accessorKey: "nome",
      header: ({ column }) => (
        <SortableColumnHeader label="NOME" column={column} />
      ),
      cell: ({ row }) => {
        const cliente = row.original;
        return (
          <Link
            href={`/cliente/${cliente.id}`}
            className="flex items-center gap-3 group/client"
          >
            <div className="w-8 h-8 rounded-full bg-[#0b1728] text-white flex items-center justify-center font-bold text-xs shrink-0 select-none transition group-hover/client:scale-105">
              {getInitials(cliente.nome)}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-semibold text-slate-900 text-xs truncate group-hover/client:text-emerald-700 transition">
                {cliente.nome}
              </span>
              {cliente.nomeSocial && (
                <span className="text-[11px] text-slate-400 truncate">
                  {cliente.nomeSocial}
                </span>
              )}
            </div>
          </Link>
        );
      },
    },
    {
      accessorKey: "cpfCnpj",
      header: ({ column }) => (
        <SortableColumnHeader label="CPF / CNPJ" column={column} />
      ),
      cell: ({ row }) => {
        const cliente = row.original;
        return (
          <span className="font-medium text-slate-900 text-xs font-mono">
            {cliente.cpfCnpj}
          </span>
        );
      },
    },
    {
      accessorKey: "email",
      header: () => (
        <span className="font-semibold text-[11px] text-slate-500 uppercase tracking-wider">
          E-MAIL
        </span>
      ),
      cell: ({ row }) => {
        const cliente = row.original;
        return (
          <span className="text-slate-700 text-xs truncate">
            {cliente.email}
          </span>
        );
      },
    },
    {
      accessorKey: "codigoAgencia",
      filterFn: (row, id, value) => {
        if (value === undefined || value === "all") return true;
        return String(row.getValue(id)) === String(value);
      },
      header: () => (
        <span className="font-semibold text-[11px] text-slate-500 uppercase tracking-wider">
          AGÊNCIA
        </span>
      ),
      cell: ({ row }) => {
        const cliente = row.original;
        const agencia = agencias.find((a) => a.codigo === cliente.codigoAgencia);
        return (
          <div className="flex flex-col">
            <span className="font-medium text-slate-900 text-xs">
              Ag. {formatCodigoAgencia(cliente.codigoAgencia)}
            </span>
            {agencia && (
              <span className="text-[11px] text-slate-400">{agencia.nome}</span>
            )}
          </div>
        );
      },
    },
    {
      id: "contas",
      header: () => (
        <span className="font-semibold text-[11px] text-slate-500 uppercase tracking-wider">
          CONTAS
        </span>
      ),
      cell: ({ row }) => {
        const cliente = row.original;
        const clientAccounts = contas.filter(
          (c) => c.cpfCnpjCliente === cliente.cpfCnpj,
        );
        if (clientAccounts.length === 0) {
          return <span className="text-[11px] text-slate-400">Sem conta</span>;
        }
        return (
          <div className="flex flex-wrap gap-1.5">
            {clientAccounts.map((conta) => (
              <Badge
                key={conta.id}
                variant={conta.tipo === "corrente" ? "emerald" : "blue"}
                className="text-[11px] font-medium whitespace-nowrap"
              >
                {conta.tipo === "corrente" ? "Corrente" : "Poupança"}
              </Badge>
            ))}
          </div>
        );
      },
    },
    {
      id: "actions",
      header: () => (
        <div className="text-right font-semibold text-[11px] text-slate-500 uppercase tracking-wider">
          AÇÕES
        </div>
      ),
      cell: ({ row }) => {
        const cliente = row.original;
        return (
          <ActionCell
            cliente={cliente}
            onViewSummary={onViewSummary}
            onGeneratePdf={onGeneratePdf}
          />
        );
      },
    },
  ];
}
