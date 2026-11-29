"use client";

import React, { createContext, useContext, useState } from "react";
import { ClienteComRelacoes, Conta } from "@/types/client";

interface InMemoryClientsContextValue {
  clientesEmMemoria: ClienteComRelacoes[];
  contasEmMemoria: Conta[];
  adicionarClienteEmMemoria: (
    cliente: ClienteComRelacoes,
    conta: Conta,
  ) => void;
}

const InMemoryClientsContext =
  createContext<InMemoryClientsContextValue | null>(null);

export function InMemoryClientsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [clientesEmMemoria, setClientesEmMemoria] = useState<
    ClienteComRelacoes[]
  >([]);
  const [contasEmMemoria, setContasEmMemoria] = useState<Conta[]>([]);

  const adicionarClienteEmMemoria = (
    cliente: ClienteComRelacoes,
    conta: Conta,
  ) => {
    setClientesEmMemoria((prev) =>
      prev.some((c) => c.id === cliente.id) ? prev : [cliente, ...prev],
    );
    setContasEmMemoria((prev) =>
      prev.some((c) => c.id === conta.id) ? prev : [conta, ...prev],
    );
  };

  return (
    <InMemoryClientsContext.Provider
      value={{
        clientesEmMemoria,
        contasEmMemoria,
        adicionarClienteEmMemoria,
      }}
    >
      {children}
    </InMemoryClientsContext.Provider>
  );
}

export function useInMemoryClients() {
  const context = useContext(InMemoryClientsContext);
  if (!context) {
    throw new Error(
      "useInMemoryClients deve ser usado dentro de InMemoryClientsProvider",
    );
  }
  return context;
}
