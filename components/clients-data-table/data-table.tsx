"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Agencia } from "@/types/client";
import { formatCodigoAgencia } from "@/data/clients";
import {
  Search,
  Plus,
  SlidersHorizontal,
  ChevronDown,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  ListX,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  agencias: Agencia[];
  onOpenNewClientModal: () => void;
}

type SortOrder = "asc" | "desc" | null;

export function DataTable<TData, TValue>({
  columns,
  data,
  agencias,
  onOpenNewClientModal,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [selectedAgency, setSelectedAgency] = useState<string>("all");
  const [nameSortOrder, setNameSortOrder] = useState<SortOrder>(null);
  const [cpfSortOrder, setCpfSortOrder] = useState<SortOrder>(null);

  const getNextSortOrder = (current: SortOrder): SortOrder => {
    if (current === null) return "asc";
    if (current === "asc") return "desc";
    return null;
  };

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
      globalFilter,
    },
    onGlobalFilterChange: setGlobalFilter,
  });

  const handleAgencyChange = (agencyCode: string) => {
    setSelectedAgency(agencyCode);
    if (agencyCode === "all") {
      table.getColumn("codigoAgencia")?.setFilterValue(undefined);
    } else {
      table.getColumn("codigoAgencia")?.setFilterValue(agencyCode);
    }
  };

  const handleNameSortToggle = () => {
    const nextOrder = getNextSortOrder(nameSortOrder);
    setNameSortOrder(nextOrder);
    setCpfSortOrder(null);

    if (nextOrder === null) {
      table.setSorting([]);
    } else {
      table.setSorting([{ id: "nome", desc: nextOrder === "desc" }]);
    }
  };

  const handleCpfSortToggle = () => {
    const nextOrder = getNextSortOrder(cpfSortOrder);
    setCpfSortOrder(nextOrder);
    setNameSortOrder(null);

    if (nextOrder === null) {
      table.setSorting([]);
    } else {
      table.setSorting([{ id: "cpfCnpj", desc: nextOrder === "desc" }]);
    }
  };

  const renderSortIcon = (order: SortOrder) => {
    if (order === "asc") {
      return <ArrowUp className="w-3.5 h-3.5 text-emerald-600 ml-0.5" />;
    }
    if (order === "desc") {
      return <ArrowDown className="w-3.5 h-3.5 text-emerald-600 ml-0.5" />;
    }
    return <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 ml-0.5" />;
  };

  const handleResetFilters = () => {
    setGlobalFilter("");
    setSelectedAgency("all");
    table.resetColumnFilters();
    table.resetSorting();
    setNameSortOrder(null);
    setCpfSortOrder(null);
  };

  const totalFiltered = table.getFilteredRowModel().rows.length;
  const pageIndex = table.getState().pagination.pageIndex;
  const pageSize = table.getState().pagination.pageSize;
  const pageCount = Math.max(1, table.getPageCount());

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs p-4 space-y-3.5">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              ref={searchInputRef}
              type="text"
              value={globalFilter ?? ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="Buscar por nome, CPF/CNPJ, e-mail ou código da agência..."
              className="w-full h-10 pl-10 pr-20 text-sm bg-slate-50/50 hover:bg-slate-50 focus:bg-white rounded-lg border border-slate-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition outline-none placeholder:text-slate-400 text-slate-800"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <kbd className="inline-flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-mono font-medium text-slate-400 bg-slate-100 rounded border border-slate-200">
                CTRL + K
              </kbd>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={onOpenNewClientModal}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#065f46] hover:bg-[#044e34] active:bg-[#033c28] rounded-lg shadow-xs transition cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Cadastrar Novo Cliente</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 text-slate-500 font-semibold uppercase tracking-wider text-[11px] mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>FILTROS:</span>
            </div>

            <div className="relative inline-block">
              <select
                value={selectedAgency}
                onChange={(e) => handleAgencyChange(e.target.value)}
                className="appearance-none h-8 pl-3 pr-8 rounded-lg bg-slate-50/80 hover:bg-slate-100/80 border border-slate-200 text-slate-700 font-medium text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
              >
                <option value="all">Todas as Agências</option>
                {agencias.map((ag) => (
                  <option key={ag.id} value={String(ag.codigo)}>
                    Ag. {formatCodigoAgencia(ag.codigo)} - {ag.nome}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
            </div>

            <button
              type="button"
              onClick={handleNameSortToggle}
              className={`flex items-center gap-1.5 h-8 px-3 rounded-lg border text-xs font-medium transition cursor-pointer ${
                nameSortOrder
                  ? "bg-emerald-50/80 border-emerald-200 text-emerald-800"
                  : "bg-slate-50/80 hover:bg-slate-100/80 border-slate-200 text-slate-700"
              }`}
            >
              <span className="text-slate-400">Nome:</span>
              <span className="font-semibold">
                {nameSortOrder === "asc"
                  ? "A - Z (Crescente)"
                  : nameSortOrder === "desc"
                    ? "Z - A (Decrescente)"
                    : "Padrão"}
              </span>
              {renderSortIcon(nameSortOrder)}
            </button>

            <button
              type="button"
              onClick={handleCpfSortToggle}
              className={`flex items-center gap-1.5 h-8 px-3 rounded-lg border text-xs font-medium transition cursor-pointer ${
                cpfSortOrder
                  ? "bg-emerald-50/80 border-emerald-200 text-emerald-800"
                  : "bg-slate-50/80 hover:bg-slate-100/80 border-slate-200 text-slate-700"
              }`}
            >
              <span className="text-slate-400">CPF/CNPJ:</span>
              <span className="font-semibold">
                {cpfSortOrder === "asc"
                  ? "0 - 9 (Crescente)"
                  : cpfSortOrder === "desc"
                    ? "9 - 0 (Decrescente)"
                    : "Padrão"}
              </span>
              {renderSortIcon(cpfSortOrder)}
            </button>
          </div>

          <button
            onClick={handleResetFilters}
            className="flex items-center gap-1 text-slate-500 hover:text-slate-800 font-medium transition cursor-pointer ml-auto"
          >
            <ListX className="w-4 h-4" />
            <span>Limpar Filtros</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs overflow-hidden">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
                className="bg-slate-50/60 border-b border-slate-200"
              >
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="py-3 px-4">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className="divide-y divide-slate-100 text-slate-700">
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="transition-colors hover:bg-slate-50/80"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="py-3.5 px-4">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center text-slate-400 py-12"
                >
                  Nenhum cliente encontrado com os filtros atuais.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 border-t border-slate-200 bg-white text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <span>
              Exibindo{" "}
              <strong>
                {totalFiltered > 0 ? pageIndex * pageSize + 1 : 0} a{" "}
                {Math.min((pageIndex + 1) * pageSize, totalFiltered)}
              </strong>{" "}
              de <strong>{totalFiltered}</strong> registros
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400">Linhas por página:</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  table.setPageSize(Number(e.target.value));
                }}
                className="h-7 px-2 border border-slate-200 rounded bg-white text-slate-700 font-medium text-xs focus:outline-none cursor-pointer"
              >
                {[10, 25, 50, 100].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-1 select-none">
            <button
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 text-slate-600 disabled:text-slate-400 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-slate-50"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            <button className="w-7 h-7 flex items-center justify-center rounded bg-[#0b1728] text-white font-semibold text-xs shadow-xs">
              {pageIndex + 1}
            </button>

            {pageCount > 1 && (
              <span className="px-1.5 text-slate-400 text-xs">
                de {pageCount}
              </span>
            )}

            <button
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => table.setPageIndex(pageCount - 1)}
              disabled={!table.getCanNextPage()}
              className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <ChevronsRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
