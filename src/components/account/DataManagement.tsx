import { useRef, useState, type ChangeEvent } from "react";
import type { UserProfile } from "../../types";
import { ConfirmDialog } from "../ConfirmDialog";
import { EXPORT_FILE_NAME, applyImportedProgress, buildExportData, clearAllAppData, validateImportedData } from "../../utils/accountData";
import "../../styles/Estilo-conta/DataManagement.css";

type DataManagementProps = {
  profile: UserProfile | null;
  hasAnyData: boolean;
  /** Com sessão iniciada, eliminar os dados apaga também a conta. */
  hasAccount: boolean;
  /** Apaga a conta no servidor; devolve a mensagem de erro, ou `null` se correu bem. */
  onDeleteAccount: () => Promise<string | null>;
  /** Devolve a mensagem de erro, ou `null` se o perfil ficou guardado. */
  onReplaceProfile: (profile: UserProfile | null) => Promise<string | null>;
  /** Chamado depois de importar/eliminar dados, para o resto da página Conta se atualizar de imediato. */
  onDataChanged: () => void;
};

type PendingImport = { fileName: string; apply: () => void };
type StatusMessage = { kind: "success" | "error"; text: string };

/**
 * "Os meus dados" (Fase 8): exportar para um ficheiro `.json`, importar de
 * um ficheiro (com validação antes de aplicar e confirmação se já existirem
 * dados) e eliminar tudo (com diálogo de confirmação explícito).
 */
export function DataManagement({
  profile,
  hasAnyData,
  hasAccount,
  onDeleteAccount,
  onReplaceProfile,
  onDataChanged,
}: DataManagementProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<StatusMessage | null>(null);
  const [pendingImport, setPendingImport] = useState<PendingImport | null>(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const handleExport = (): void => {
    const data = buildExportData(profile);
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = EXPORT_FILE_NAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setStatus({ kind: "success", text: `Cópia guardada no ficheiro "${EXPORT_FILE_NAME}".` });
  };

  const applyImport = (rawText: string, fileName: string): void => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      setStatus({ kind: "error", text: "Este ficheiro não é uma cópia do ContaComigo. Escolhe o ficheiro que descarregaste em Exportar dados. Nada foi alterado." });
      return;
    }

    const result = validateImportedData(parsed);
    if (!result.ok) {
      setStatus({ kind: "error", text: `${result.error} Nada foi alterado.` });
      return;
    }

    const applyNow = async (): Promise<void> => {
      setPendingImport(null);
      applyImportedProgress(result.data);
      const profileError = await onReplaceProfile(result.data.profile);
      onDataChanged();
      setStatus(
        profileError === null
          ? { kind: "success", text: "Dados importados. O teu perfil e o teu progresso já estão atualizados." }
          : {
              kind: "error",
              text: `O progresso foi importado, mas o nome e o percurso da conta não mudaram. ${profileError}`,
            },
      );
    };

    if (hasAnyData) {
      setPendingImport({ fileName, apply: applyNow });
    } else {
      void applyNow();
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    event.target.value = ""; // permite voltar a escolher o mesmo ficheiro depois
    if (file === undefined) return;

    const reader = new FileReader();
    reader.onload = () => {
      applyImport(typeof reader.result === "string" ? reader.result : "", file.name);
    };
    reader.onerror = () => {
      setStatus({ kind: "error", text: "Não conseguimos ler este ficheiro. Tenta outra vez ou escolhe outro. Nada foi alterado." });
    };
    reader.readAsText(file);
  };

  const handleDeleteConfirmed = async (): Promise<void> => {
    setConfirmingDelete(false);
    if (hasAccount) {
      // Primeiro a conta: se o servidor falhar, não se apaga nada.
      const accountError = await onDeleteAccount();
      if (accountError !== null) {
        setStatus({ kind: "error", text: `${accountError} Nada foi eliminado.` });
        return;
      }
    }
    clearAllAppData();
    await onReplaceProfile(null);
    onDataChanged();
    setStatus({
      kind: "success",
      text: hasAccount
        ? "A tua conta e os dados deste navegador foram eliminados."
        : "Os teus dados foram eliminados deste navegador.",
    });
  };

  return (
    <div className="data-management">
      <div className="data-management__actions">
        <button type="button" className="btn btn--outline btn--sm" onClick={handleExport}>
          Exportar dados
        </button>
        <button type="button" className="btn btn--outline btn--sm" onClick={() => fileInputRef.current?.click()}>
          Importar dados
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          className="visually-hidden"
          onChange={handleFileChange}
          aria-label="Escolher ficheiro de dados a importar"
        />
        <button type="button" className="btn btn--outline btn--sm data-management__delete" onClick={() => setConfirmingDelete(true)}>
          {hasAccount ? "Eliminar conta e dados" : "Eliminar todos os dados"}
        </button>
      </div>

      {status !== null && (
        <p
          className={`data-management__status data-management__status--${status.kind}`}
          role="status"
          aria-live="polite"
        >
          {status.text}
        </p>
      )}

      {pendingImport !== null && (
        <ConfirmDialog
          title="Substituir dados existentes?"
          description={`Já tens dados guardados${hasAccount ? " na conta" : " neste navegador"}. Importar "${pendingImport.fileName}" vai substituir o perfil e o progresso atuais. As medalhas que já tens ficam. Esta ação não pode ser desfeita.`}
          confirmLabel="Importar e substituir"
          onConfirm={pendingImport.apply}
          onCancel={() => setPendingImport(null)}
        />
      )}

      {confirmingDelete && (
        <ConfirmDialog
          title={hasAccount ? "Eliminar a conta e todos os dados?" : "Eliminar todos os dados?"}
          description={
            hasAccount
              ? "A tua conta vai ser apagada, com todas as aulas e medalhas, no servidor e neste navegador. Esta ação não pode ser desfeita."
              : "O teu perfil, as tuas medalhas e o progresso de todos os percursos vão ser apagados deste navegador. Esta ação não pode ser desfeita."
          }
          confirmLabel="Eliminar tudo"
          onConfirm={handleDeleteConfirmed}
          onCancel={() => setConfirmingDelete(false)}
        />
      )}
    </div>
  );
}
