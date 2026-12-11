import { useEffect, useRef } from "react";
import "../styles/Estilo-elementos-interface/ConfirmDialog.css";

type ConfirmDialogProps = {
  /** Título curto do diálogo (ex.: "Eliminar todos os dados?"). */
  title: string;
  /** Texto explicativo do que vai acontecer. */
  description: string;
  /** Rótulo do botão de confirmação (ex.: "Eliminar tudo"). */
  confirmLabel: string;
  cancelLabel?: string;
  /** "alertdialog" para ações destrutivas/irreversíveis (o padrão), "dialog" para confirmações simples. */
  variant?: "dialog" | "alertdialog";
  onConfirm: () => void;
  onCancel: () => void;
};

/**
 * Diálogo de confirmação genérico e acessível (Fase 8): usado por
 * "Eliminar todos os dados" e por "substituir dados existentes" na
 * importação. Implementa foco inicial no botão de cancelar, fecho com
 * Escape, e devolução do foco ao elemento que abriu o diálogo (o próprio
 * botão que despoletou a ação, gerido pelo componente que o usa através de
 * `onCancel`/`onConfirm`, que devem repor o estado que mostra o diálogo).
 *
 * O percurso já tinha um padrão de confirmação em linha (`CoursePath.tsx`,
 * "Reiniciar progresso"); este componente cobre os casos que precisam de
 * um verdadeiro diálogo modal com `role="dialog"`/`"alertdialog"`.
 */
export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancelar",
  variant = "alertdialog",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const triggerElement = document.activeElement as HTMLElement | null;
    cancelButtonRef.current?.focus();

    return () => {
      // Devolve o foco ao botão que abriu o diálogo, ao fechar (confirmar ou cancelar).
      triggerElement?.focus();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCancel();
        return;
      }
      if (event.key !== "Tab") return;

      // Focus trap simples: mantém o foco dentro do diálogo.
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable === undefined || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onCancel]);

  return (
    <div className="confirm-dialog__backdrop" onMouseDown={onCancel}>
      <div
        ref={dialogRef}
        className="confirm-dialog"
        role={variant}
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-description"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <h2 className="confirm-dialog__title" id="confirm-dialog-title">
          {title}
        </h2>
        <p className="confirm-dialog__description" id="confirm-dialog-description">
          {description}
        </p>
        <div className="confirm-dialog__actions">
          <button type="button" ref={cancelButtonRef} className="btn btn--outline btn--sm" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button type="button" className="btn btn--primary btn--sm" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
