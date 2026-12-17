"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { X, Send, Bot, Trash2 } from "lucide-react";
import { readChatStream } from "@/lib/chat-stream";
import { StreamingTypewriter } from "@/lib/typewriter";

const FALLBACK_RESPONSE = "I'm having trouble connecting to the chat service. Please try again.";
const EMPTY_RESPONSE_FALLBACK = "I couldn't generate a response. Please try again.";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED_QUESTIONS = [
  "What is Aziz's Agentic AI experience?",
  "What did Aziz build at Tunisie Telecom?",
  "What is Karhebti?",
  "Tell me about Aziz's NVIDIA AI certifications.",
];

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: isLoading ? "auto" : "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      abortRef.current = null;
    };
  }, []);

  const sendMessage = useCallback(
    async (raw: string) => {
      const trimmed = raw.trim();
      if (!trimmed || abortRef.current) return;

      const userMsg: Message = { id: `user-${Date.now()}`, role: "user", content: trimmed };
      const assistantId = `assistant-${Date.now()}`;
      const history = [...messages, userMsg];
      const controller = new AbortController();
      abortRef.current = controller;

      let latestContent = "";
      let typewriter: StreamingTypewriter | null = null;

      const setAssistantContent = (content: string) => {
        setMessages((prev) => prev.map((msg) => (msg.id === assistantId ? { ...msg, content } : msg)));
      };

      setMessages((prev) => [...prev, userMsg, { id: assistantId, role: "assistant", content: "" }]);
      setInput("");
      setIsLoading(true);
      setError(null);

      // Auto-resize textarea
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history }),
          signal: controller.signal,
        });

        if (!response.ok) {
          let fallback = FALLBACK_RESPONSE;
          try {
            const data = (await response.json()) as { fallback?: unknown };
            if (typeof data.fallback === "string" && data.fallback) fallback = data.fallback;
          } catch {
            // Keep the generic fallback when the error body is not JSON.
          }
          setAssistantContent(fallback);
          return;
        }

        const reduceMotion =
          typeof window !== "undefined" &&
          typeof window.matchMedia === "function" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (reduceMotion) {
          const result = await readChatStream(response, (delta) => {
            latestContent += delta;
            setAssistantContent(latestContent);
          });

          if (result.error) {
            if (result.content) {
              setError(result.error);
            } else {
              setAssistantContent(result.error);
            }
          } else if (!result.content) {
            setAssistantContent(EMPTY_RESPONSE_FALLBACK);
          }
          return;
        }

        const typer = new StreamingTypewriter({
          onUpdate: setAssistantContent,
          signal: controller.signal,
        });
        typewriter = typer;

        const result = await readChatStream(response, (delta) => {
          latestContent += delta;
          typer.push(delta);
        });

        if (result.error) {
          typer.flush();
          if (result.content) {
            setError(result.error);
          } else {
            setAssistantContent(result.error);
          }
          return;
        }

        await typer.finish();
        if (controller.signal.aborted) return;
        if (!result.content) {
          setAssistantContent(EMPTY_RESPONSE_FALLBACK);
        }
      } catch (err) {
        if ((err as Error)?.name === "AbortError" || controller.signal.aborted) return;
        typewriter?.flush();
        setAssistantContent(latestContent || FALLBACK_RESPONSE);
        setError("Connection failed. Please try again.");
      } finally {
        if (abortRef.current === controller) abortRef.current = null;
        if (!controller.signal.aborted) setIsLoading(false);
      }
    },
    [messages]
  );

  const handleSend = useCallback(() => {
    void sendMessage(input);
  }, [input, sendMessage]);

  const handleSuggestedQuestion = useCallback(
    (question: string) => {
      void sendMessage(question);
    },
    [sendMessage]
  );

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  const handleInput = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    // Auto-resize
    const textarea = e.target;
    textarea.style.height = "auto";
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + "px";
  }, []);

  const clearChat = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setMessages([]);
    setError(null);
    setIsLoading(false);
  }, []);

  const defaultMessages: Message[] = [
    {
      id: "welcome",
      role: "assistant",
      content: `Hi! I'm Aziz's portfolio assistant. I can tell you about his Agentic AI work, AIOps experience, projects, skills, certifications, and career interests.\n\nTry asking:\n- What is Aziz's Agentic AI experience?\n- What did Aziz build at Tunisie Telecom?\n- What is Karhebti?\n- Tell me about Aziz's NVIDIA AI certifications.`,
    },
  ];

  const lastMessage = messages[messages.length - 1];
  const awaitingFirstToken = isLoading && lastMessage?.role === "assistant" && !lastMessage.content;
  const isStreamingAnswer = isLoading && lastMessage?.role === "assistant" && Boolean(lastMessage.content);

  return (
    <div className="chat-root">
      {isOpen ? (
        <div className="chat-panel" role="dialog" aria-label="Chat with Aziz">
          <div className="chat-head">
            <div className="chat-head-avatar" aria-hidden="true">
              <Bot className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="chat-head-title">Ask About Aziz</h3>
              <p className="chat-head-status">
                <span className={isLoading ? "chat-head-dot is-busy" : "chat-head-dot"} aria-hidden="true" />
                {isLoading ? (isStreamingAnswer ? "Answering..." : "Thinking...") : "Local portfolio assistant"}
              </p>
            </div>
            <button
              type="button"
              onClick={clearChat}
              className="chat-icon-btn"
              aria-label="Clear chat"
              title="Clear chat"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="chat-icon-btn"
              aria-label="Close chat"
              title="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="chat-messages" aria-busy={isLoading}>
            {messages.length === 0 && !isLoading ? (
              <div className="chat-msg is-bot">{defaultMessages[0].content}</div>
            ) : null}

            {messages.map((msg) =>
              msg.content ? (
                <div key={msg.id} className={msg.role === "user" ? "chat-msg is-user" : "chat-msg is-bot"}>
                  {msg.content}
                </div>
              ) : null
            )}

            {awaitingFirstToken ? (
              <div className="chat-msg is-bot">
                <span className="chat-typing" role="status" aria-label="Thinking">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            ) : null}

            {error ? (
              <div className="chat-msg is-bot is-error" role="alert">
                {error}
              </div>
            ) : null}

            <div ref={messagesEndRef} />
          </div>

          {messages.length === 0 && !isLoading ? (
            <div className="chat-suggestions">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSuggestedQuestion(q)}
                  className="chat-suggestion"
                >
                  {q}
                </button>
              ))}
            </div>
          ) : null}

          <div className="chat-input-row">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              placeholder="Ask about Aziz..."
              rows={1}
              className="chat-input"
              aria-label="Chat message input"
            />
            <button
              type="button"
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="chat-send"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="chat-hint">Enter to send · Shift+Enter for new line</p>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="chat-fab"
        aria-label={isOpen ? "Close chat about Aziz" : "Open chat about Aziz"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
        {!isOpen ? <span className="chat-fab-badge" aria-hidden="true" /> : null}
      </button>
    </div>
  );
}
