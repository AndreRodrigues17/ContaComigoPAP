/**
 * Página do Assistente ContaComigo (Fase 11): FAQ interativo.
 *
 * Junta o aviso de âmbito, a conversa (scroll interno) e o campo de
 * escrita, com "Limpar conversa" protegido pelo ConfirmDialog comum
 * (só aparece quando há mensagens para apagar). As respostas vêm
 * exclusivamente da base escrita em `src/data/faq/`.
 */
import { useState } from "react";
import { Button } from "../components/Button";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { SectionTitle } from "../components/SectionTitle";
import { AssistantNotice } from "../components/assistant/AssistantNotice";
import { ChatInput } from "../components/assistant/ChatInput";
import { ChatWindow } from "../components/assistant/ChatWindow";
import { useAssistant } from "../hooks/useAssistant";
import "../styles/Estilo-assistente/Assistente.css";

export function Assistant() {
  const {
    messages,
    isTyping,
    sendQuestion,
    clearConversation,
    hasConversation,
    initialSuggestions,
    storageUnavailable,
  } = useAssistant();
  const [confirmingClear, setConfirmingClear] = useState(false);

  return (
    <section className="section assistente" aria-labelledby="assistente-title">
      <div className="container assistente__container">
        <SectionTitle
          id="assistente-title"
          headingLevel="h1"
          eyebrow="Ajuda"
          title="Assistente ContaComigo"
          description="Pergunta o que quiseres sobre o conteúdo da plataforma — as respostas vêm de uma base escrita para o projeto."
        />

        <AssistantNotice />

        {storageUnavailable && (
          <p className="assistente__storage-warning" role="alert">
            O armazenamento local está indisponível: a conversa funciona apenas em memória e não fica guardada.
          </p>
        )}

        <div className="assistente__barra">
          <p className="assistente__estado" aria-hidden="true">
            {messages.length} {messages.length === 1 ? "mensagem" : "mensagens"}
          </p>
          <Button
            variant="ghost"
            size="sm"
            disabled={!hasConversation}
            onClick={() => setConfirmingClear(true)}
            ariaLabel="Limpar a conversa com o assistente"
          >
            Limpar conversa
          </Button>
        </div>

        <div className="assistente__card">
          <ChatWindow
            messages={messages}
            isTyping={isTyping}
            onPickSuggestion={sendQuestion}
            initialSuggestions={initialSuggestions}
          />
          <ChatInput onSend={sendQuestion} />
        </div>
      </div>

      {confirmingClear && (
        <ConfirmDialog
          title="Limpar a conversa?"
          description="Todas as mensagens desta conversa vão ser apagadas. As perguntas sugeridas continuam disponíveis."
          confirmLabel="Limpar conversa"
          onConfirm={() => {
            clearConversation();
            setConfirmingClear(false);
          }}
          onCancel={() => setConfirmingClear(false)}
        />
      )}
    </section>
  );
}
