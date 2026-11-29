"use client";

import {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Agencia, Cliente, Conta } from "@/types/client";
import { formatBalanceBR } from "@/lib/api";
import { Mail, MapPin, Landmark, Calendar } from "lucide-react";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CL";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

interface ClientDetailsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cliente: Cliente | null;
  agencia?: Agencia | null;
  contas?: Conta[];
}

export function ClientDetailsModal({
  open,
  onOpenChange,
  cliente,
  agencia,
  contas = [],
}: ClientDetailsModalProps) {
  if (!cliente) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogHeader>
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#0b1728] text-white flex items-center justify-center font-bold text-sm shadow-xs">
            {getInitials(cliente.nome)}
          </div>
          <div className="text-left">
            <DialogTitle className="text-base">{cliente.nome}</DialogTitle>
            {cliente.nomeSocial && (
              <DialogDescription className="text-xs">
                Nome Social: {cliente.nomeSocial}
              </DialogDescription>
            )}
          </div>
        </div>
      </DialogHeader>

      <div className="space-y-4 py-2 text-sm">
        <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200/80">
          <div>
            <p className="text-[11px] font-semibold text-slate-500 uppercase">
              CPF / CNPJ
            </p>
            <p className="font-mono font-medium text-slate-900 mt-0.5 text-xs">
              {cliente.cpfCnpj}
            </p>
            {cliente.rg && (
              <p className="text-xs text-slate-500 mt-0.5">RG: {cliente.rg}</p>
            )}
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-500 uppercase">
              Estado Civil
            </p>
            <p className="font-medium text-slate-900 mt-0.5 text-xs">
              {cliente.estadoCivil}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-500 uppercase">
              Renda Anual
            </p>
            <p className="font-semibold text-slate-900 mt-0.5 text-xs">
              {formatBalanceBR(cliente.rendaAnual, true)}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-500 uppercase">
              Patrimônio
            </p>
            <p className="font-semibold text-slate-900 mt-0.5 text-xs">
              {formatBalanceBR(cliente.patrimonio, true)}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-slate-700">
            <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="font-semibold text-xs text-slate-500 uppercase">
              Data de Nascimento:
            </span>
            <span className="text-xs font-medium">
              {cliente.dataNascimento}
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <Mail className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="font-semibold text-xs text-slate-500 uppercase">
              E-mail:
            </span>
            <span className="text-xs font-mono break-all">{cliente.email}</span>
          </div>
          <div className="flex items-start gap-2 text-slate-700">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <span className="font-semibold text-xs text-slate-500 uppercase shrink-0">
              Endereço:
            </span>
            <span className="text-xs">{cliente.endereco}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <Landmark className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="font-semibold text-xs text-slate-500 uppercase">
              Agência:
            </span>
            <span className="text-xs font-medium">
              Ag. {cliente.codigoAgencia}
              {agencia ? ` - ${agencia.nome}` : ""}
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 space-y-2">
          <p className="text-[11px] font-semibold text-slate-500 uppercase">
            Contas ({contas.length})
          </p>
          {contas.length === 0 ? (
            <p className="text-xs text-slate-400">Nenhuma conta vinculada.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {contas.map((conta) => (
                <Badge
                  key={conta.id}
                  variant={conta.tipo === "corrente" ? "emerald" : "blue"}
                  className="text-xs"
                >
                  {conta.tipo === "corrente" ? "Corrente" : "Poupança"} •{" "}
                  {formatBalanceBR(conta.saldo, true)}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={() => onOpenChange(false)}>
          Fechar
        </Button>
      </DialogFooter>
    </Dialog>
  );
}
