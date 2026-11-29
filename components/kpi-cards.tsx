"use client";

import { Users, Building2, Wallet } from "lucide-react";
import { Card } from "@/components/ui/card";

interface KPICardsProps {
  totalClientes: number;
  totalAgencias: number;
  totalContas: number;
}

export function KPICards({
  totalClientes,
  totalAgencias,
  totalContas,
}: KPICardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="p-5 flex items-start justify-between border-slate-200/90 shadow-xs hover:shadow-sm transition-shadow">
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            CLIENTES EXISTENTES
          </p>
          <p className="text-2xl font-bold text-slate-900 tracking-tight">
            {totalClientes.toLocaleString("pt-BR")}
          </p>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-100 text-slate-600">
          <Users className="w-5 h-5 stroke-[1.8]" />
        </div>
      </Card>

      <Card className="p-5 flex items-start justify-between border-slate-200/90 shadow-xs hover:shadow-sm transition-shadow">
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            AGÊNCIAS EXISTENTES
          </p>
          <p className="text-2xl font-bold text-slate-900 tracking-tight">
            {totalAgencias}
          </p>
        </div>
        <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600">
          <Building2 className="w-5 h-5 stroke-[1.8]" />
        </div>
      </Card>

      <Card className="p-5 flex items-start justify-between border-slate-200/90 shadow-xs hover:shadow-sm transition-shadow">
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            TOTAL DE CONTAS
          </p>
          <p className="text-2xl font-bold text-slate-900 tracking-tight">
            {totalContas}
          </p>
        </div>
        <div className="p-2.5 rounded-lg bg-sky-50 text-sky-600">
          <Wallet className="w-5 h-5 stroke-[1.8]" />
        </div>
      </Card>
    </div>
  );
}
