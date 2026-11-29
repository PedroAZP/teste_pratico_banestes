"use client";

import { LayoutList, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function VerdeBankHeader() {
  const pathname = usePathname();

  const isHome = pathname === "/";
  const isClientes =
    pathname === "/clientes" || pathname.startsWith("/clientes/");

  return (
    <header className="sticky top-0 z-40 w-full bg-[#03151b] border-b border-[#0b2832] px-6 py-3 flex items-center justify-between text-white shadow-md">
      <div className="flex items-center gap-6">
        {/* Logo VerdeBank */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex items-center justify-center w-7 h-7 rounded-md bg-emerald-950/80 border border-emerald-500/40 text-emerald-400">
            <svg
              className="w-4 h-4 fill-emerald-400 stroke-emerald-400"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2L2 19h20L12 2zm0 4.2L18.4 17H5.6L12 6.2z"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-base tracking-tight text-white flex items-center gap-0.5">
              Data<span className="text-emerald-400">Bank</span>
            </span>
          </div>
        </div>

        {/* Active Nav Item: Clientes */}
        <div className="flex items-center gap-2">
          <Link href="/" aria-current={isHome ? "page" : undefined}>
            <button
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition shadow-inner text-xs font-medium border cursor-pointer ${isHome ? `bg-[#064e3b] hover:bg-[#054030] text-emerald-100 border-emerald-500/30` : `bg-gray-800 text-white hover:bg-gray-600 border-gray-700`}`}
            >
              <LayoutList
                className={`w-3.5 h-3.5 ${isHome ? "text-emerald-300" : "text-white"}`}
              />
              <span>Visão Geral</span>
            </button>
          </Link>
          {!isHome && (
            <Link
              href="/clientes"
              aria-current={isClientes ? "page" : undefined}
            >
              <button
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition shadow-inner cursor-pointer bg-[#064e3b] hover:bg-[#054030] text-emerald-100 text-xs font-medium border border-emerald-500/30`}
              >
                <Users className="w-3.5 h-3.5 text-emerald-300" />
                <span>Clientes</span>
              </button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
