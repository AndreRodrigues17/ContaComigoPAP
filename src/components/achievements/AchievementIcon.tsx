import type { ReactNode } from "react";
import "../../styles/Estilo-conquistas/AchievementIcon.css";

/**
 * Mapa de ícones SVG inline das medalhas (Fase 9): sem imagens externas nem
 * bibliotecas de ícones. Todos são decorativos (a medalha já tem título em
 * texto), herdam `currentColor` e adaptam-se ao tema.
 */
const ICONS: Record<string, ReactNode> = {
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5 13 13l-4.5 2.5L11 11z" />
    </>
  ),
  footsteps: (
    <>
      <path d="M7 3c2 0 3 1.8 3 4s-.6 3-1 4.5C8.6 13 8 14 7 14s-1.6-1-2-2.5C4.6 10 4 9.2 4 7s1-4 3-4z" />
      <path d="M5.5 17.5h3M6 20.5h2" />
      <path d="M17 10c2 0 3 1.8 3 4s-.6 3-1 4.5c-.4 1.5-1 2.5-2 2.5s-1.6-1-2-2.5c-.4-1.5-1-2.3-1-4.5s1-4 3-4z" />
      <path d="M15.5 3.5h3M16 6.5h2" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="15.5" rx="2" />
      <path d="M4 10h16M8.5 3v4M15.5 3v4" />
      <path d="m9 15 2.2 2.2L15.5 13" />
    </>
  ),
  flag: (
    <>
      <path d="M5 21V4" />
      <path d="M5 5c2.5-1.6 5-1.6 7.5 0S17.5 6.6 20 5v8c-2.5 1.6-5 1.6-7.5 0S7.5 11.4 5 13" />
    </>
  ),
  medal: (
    <>
      <circle cx="12" cy="14" r="5.5" />
      <path d="m8.5 9.5-3-6h4L12 8l2.5-4.5h4l-3 6" />
      <path d="m12 11.5 1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z" />
    </>
  ),
  trophy: (
    <>
      <path d="M8 4h8v6a4 4 0 0 1-8 0z" />
      <path d="M8 5H4.5c0 3.5 1.5 5.5 3.5 5.5M16 5h3.5c0 3.5-1.5 5.5-3.5 5.5" />
      <path d="M12 14v4M8.5 21h7M10 18h4" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
      <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20M8 7.5h8" />
    </>
  ),
  star: (
    <>
      <path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m7.5 12.5 3 3 6-6.5" />
    </>
  ),
  map: (
    <>
      <path d="m9 4-5 2v14l5-2 6 2 5-2V4l-5 2z" />
      <path d="M9 4v14M15 6v14" />
    </>
  ),
  calculator: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 7h8" />
      <path d="M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h.01M15.5 18h.01" />
    </>
  ),
  puzzle: (
    <>
      <path d="M9 4h4v2.5a2 2 0 1 0 4 0V4h3v5h-2.5a2 2 0 1 0 0 4H20v7h-5v-2.5a2 2 0 1 0-4 0V20H4v-5h2.5a2 2 0 1 0 0-4H4V4z" />
    </>
  ),
  lock: (
    <>
      <rect x="5.5" y="10.5" width="13" height="9.5" rx="2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
      <path d="M12 14v2.5" />
    </>
  ),
};

type AchievementIconProps = {
  /** Identificador do ícone na lista de medalhas (ex.: "medal", "trophy"). */
  icon: string;
  /** Tamanho em píxeis (omissão: 24). */
  size?: number;
  /** Verdadeiro quando o ícone representa estado bloqueado (cadeado). */
  locked?: boolean;
};

export function AchievementIcon({ icon, size = 24, locked = false }: AchievementIconProps) {
  const glyph = locked ? (ICONS.lock ?? ICONS.medal) : (ICONS[icon] ?? ICONS.medal);
  return (
    <svg
      className={`achievement-icon${locked ? " achievement-icon--locked" : ""}`}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {glyph}
    </svg>
  );
}
