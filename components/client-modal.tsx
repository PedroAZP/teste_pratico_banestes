"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Cliente, EstadoCivil } from "@/types/client";
import { AGENCIAS_DATA, formatCodigoAgencia } from "@/data/clients";

interface ClientModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (cliente: Cliente) => void;
}

const ESTADO_CIVIL_OPTIONS: EstadoCivil[] = [
  "Solteiro",
  "Casado",
  "Viúvo",
  "Divorciado",
];

interface FormState {
  cpfCnpj: string;
  rg: string;
  dataNascimento: string;
  nome: string;
  nomeSocial: string;
  email: string;
  endereco: string;
  rendaAnual: string;
  patrimonio: string;
  estadoCivil: EstadoCivil;
  codigoAgencia: number;
}

const EMPTY_FORM: FormState = {
  cpfCnpj: "",
  rg: "",
  dataNascimento: "",
  nome: "",
  nomeSocial: "",
  email: "",
  endereco: "",
  rendaAnual: "",
  patrimonio: "",
  estadoCivil: "Solteiro",
  codigoAgencia: AGENCIAS_DATA[0].codigo,
};

const selectClass =
  "flex h-9 w-full rounded-lg border border-slate-200 bg-white px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500";

const labelClass = "text-xs font-semibold text-slate-700";

export function ClientModal({ open, onOpenChange, onSave }: ClientModalProps) {
  const [formData, setFormData] = useState<FormState>(EMPTY_FORM);

  useEffect(() => {
    if (open) setFormData(EMPTY_FORM);
  }, [open]);

  const set = <K extends keyof FormState>(field: K, value: FormState[K]) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome || !formData.cpfCnpj || !formData.email || !formData.endereco) {
      return;
    }

    const cliente: Cliente = {
      id: Math.random().toString(36).substring(2, 9),
      cpfCnpj: formData.cpfCnpj.trim(),
      rg: formData.rg.trim() || undefined,
      dataNascimento: formData.dataNascimento
        ? new Date(`${formData.dataNascimento}T00:00:00`)
        : new Date(),
      nome: formData.nome.trim(),
      nomeSocial: formData.nomeSocial.trim() || undefined,
      email: formData.email.trim(),
      endereco: formData.endereco.trim(),
      rendaAnual: Number(formData.rendaAnual) || 0,
      patrimonio: Number(formData.patrimonio) || 0,
      estadoCivil: formData.estadoCivil,
      codigoAgencia: Number(formData.codigoAgencia),
    };

    onSave(cliente);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogHeader>
        <DialogTitle>Cadastrar Novo Cliente</DialogTitle>
        <DialogDescription>
          Preencha os campos cadastrais do cliente conforme a base de dados.
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-4 py-2">
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
          Identificação
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className={labelClass}>Nome *</label>
            <Input
              required
              placeholder="Ex: Carlos Eduardo Silveira"
              value={formData.nome}
              onChange={(e) => set("nome", e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className={labelClass}>Nome Social</label>
            <Input
              placeholder="Ex: Carlos Silveira"
              value={formData.nomeSocial}
              onChange={(e) => set("nomeSocial", e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className={labelClass}>CPF / CNPJ *</label>
            <Input
              required
              placeholder="000.000.000-00 ou 00.000.000/0001-00"
              value={formData.cpfCnpj}
              onChange={(e) => set("cpfCnpj", e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className={labelClass}>RG</label>
            <Input
              placeholder="Ex: 34.819.291-9"
              value={formData.rg}
              onChange={(e) => set("rg", e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className={labelClass}>Data de Nascimento *</label>
            <Input
              required
              type="date"
              value={formData.dataNascimento}
              onChange={(e) => set("dataNascimento", e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className={labelClass}>Estado Civil *</label>
            <select
              className={selectClass}
              value={formData.estadoCivil}
              onChange={(e) => set("estadoCivil", e.target.value as EstadoCivil)}
            >
              {ESTADO_CIVIL_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
          Contato &amp; Endereço
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className={labelClass}>E-mail *</label>
            <Input
              required
              type="email"
              placeholder="cliente@exemplo.com.br"
              value={formData.email}
              onChange={(e) => set("email", e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className={labelClass}>Agência *</label>
            <select
              className={selectClass}
              value={formData.codigoAgencia}
              onChange={(e) => set("codigoAgencia", Number(e.target.value))}
            >
              {AGENCIAS_DATA.map((ag) => (
                <option key={ag.id} value={ag.codigo}>
                  Ag. {formatCodigoAgencia(ag.codigo)} — {ag.nome}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <label className={labelClass}>Endereço *</label>
          <Input
            required
            placeholder="Ex: Av. Brigadeiro Faria Lima, 3477 - São Paulo, SP"
            value={formData.endereco}
            onChange={(e) => set("endereco", e.target.value)}
          />
        </div>

        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
          Capacidade Financeira
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className={labelClass}>Renda Anual (R$) *</label>
            <Input
              required
              type="number"
              min="0"
              step="0.01"
              placeholder="Ex: 1850000"
              value={formData.rendaAnual}
              onChange={(e) => set("rendaAnual", e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className={labelClass}>Patrimônio (R$) *</label>
            <Input
              required
              type="number"
              min="0"
              step="0.01"
              placeholder="Ex: 14500000"
              value={formData.patrimonio}
              onChange={(e) => set("patrimonio", e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancelar
          </Button>
          <Button type="submit">Confirmar Cadastro</Button>
        </DialogFooter>
      </form>
    </Dialog>
  );
}
