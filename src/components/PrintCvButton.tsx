"use client";

import { Printer } from "lucide-react";

export function PrintCvButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>Cetak / Simpan PDF</span>
    </button>
  );
}

