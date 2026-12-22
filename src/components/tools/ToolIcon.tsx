import type { ReactNode } from "react";

/** Um desenho por simulador, no mesmo traço dos ícones das medalhas. */
const ICONS: Record<string, ReactNode> = {
  // Moedas empilhadas
  poupanca: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
      <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </>
  ),
  // Crescimento em linha reta
  "juros-simples": (
    <>
      <path d="M4 3v17h17" />
      <path d="m7 16 12-9" />
    </>
  ),
  // Crescimento em curva
  "juros-compostos": (
    <>
      <path d="M4 3v17h17" />
      <path d="M7 17c7 0 11-4 12-12" />
    </>
  ),
  // Etiqueta de preço
  inflacao: (
    <>
      <path d="M12 3H4v8l9.5 9.5 8-8z" />
      <path d="M8 7.5h.01" />
    </>
  ),
  // Orçamento dividido em fatias
  orcamento: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v9l6.4 6.4M12 12H3" />
    </>
  ),
  // Cartão
  credito: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="M2.5 10h19M6.5 15h4" />
    </>
  ),
  // Barras que sobem
  investimento: <path d="M4 20V14M10 20v-9M16 20V8M22 20V4M2 20h21" />,
};

/** Ícone decorativo de um simulador (o título em texto está sempre ao lado). */
export function ToolIcon({ toolId }: { toolId: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[toolId] ?? ICONS.poupanca}
    </svg>
  );
}
