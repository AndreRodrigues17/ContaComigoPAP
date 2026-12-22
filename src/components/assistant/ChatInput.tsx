/**
 * Campo de escrita do Assistente (Fase 11): envia com Enter ou no
 * botão, limita a pergunta a 200 caracteres e nunca envia texto vazio.
 * A etiqueta existe e está associada ao campo (visualmente escondida).
 */
import { useState } from "react";
import type { FormEvent } from "react";
import { ASSISTANT_MAX_INPUT_LENGTH } from "../../hooks/useAssistant";
import "../../styles/Estilo-assistente/Conversa.css";

type ChatInputProps = {
  onSend: (text: string) => void;
  disabled?: boolean;
};

export function ChatInput({ onSend, disabled = false }: ChatInputProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
  };

  const canSend = !disabled && value.trim().length > 0;

  return (
    <form className="conversa__entrada" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="assistente-pergunta">
        Escreve a tua pergunta ao assistente
      </label>
      <input
        id="assistente-pergunta"
        className="conversa__campo"
        type="text"
        value={value}
        maxLength={ASSISTANT_MAX_INPUT_LENGTH}
        placeholder="Escreve a tua pergunta…"
        autoComplete="off"
        enterKeyHint="send"
        onChange={(event) => setValue(event.target.value)}
        onFocus={(event) => {
          // Garante que o teclado móvel não tapa o campo: após a pausa
          // do teclado, traz o fim do formulário para o ecrã.
          window.setTimeout(() => {
            event.target.scrollIntoView({ block: "end", behavior: "smooth" });
          }, 250);
        }}
      />
      <span className="conversa__contador" aria-hidden="true">
        {value.length}/{ASSISTANT_MAX_INPUT_LENGTH}
      </span>
      <button className="conversa__enviar" type="submit" disabled={!canSend}>
        Perguntar
      </button>
    </form>
  );
}
