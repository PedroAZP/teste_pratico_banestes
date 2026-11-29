import type { Metadata } from "next";
import { InMemoryClientsProvider } from "@/components/in-memory-clients-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "VerdeBank Institutional - Gestão de Clientes",
  description:
    "Plataforma Institucional VerdeBank de Gestão e Compliance de Clientes Bacen",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans bg-[#f3f5f8]">
        <InMemoryClientsProvider>{children}</InMemoryClientsProvider>
      </body>
    </html>
  );
}
