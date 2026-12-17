"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { X, Send, Bot, Trash2 } from "lucide-react";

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

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSend = useCallback(async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMsg: Message = { id: `user-${Date.now()}`, role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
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
        body: JSON.stringify({
          messages: [...messages, userMsg],
        }),
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        const fallback = data.fallback || "I'm having trouble connecting to the chat service. Please try again.";
        const assistantMsg: Message = { id: `assistant-${Date.now()}`, role: "assistant", content: fallback };
        setMessages((prev) => [...prev, assistantMsg]);
        setError(null);
      } else {
        const assistantMsg: Message = { id: `assistant-${Date.now()}`, role: "assistant", content: data.content };
        setMessages((prev) => [...prev, assistantMsg]);
      }
    } catch {
      const assistantMsg: Message = { id: `assistant-${Date.now()}`, role: "assistant", content: "I'm having trouble connecting to the chat service. Please try again." };
      setMessages((prev) => [...prev, assistantMsg]);
      setError("Connection failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, messages]);

  const handleSuggestedQuestion = useCallback(async (question: string) => {
    setInput(question);
    const userMsg: Message = { id: `user-${Date.now()}`, role: "user", content: question };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [userMsg] }),
      });
      const data = await response.json();
      const content = data.content || data.fallback || "I couldn't generate a response.";
      const assistantMsg: Message = { id: `assistant-${Date.now()}`, role: "assistant", content };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      const assistantMsg: Message = { id: `assistant-${Date.now()}`, role: "assistant", content: "I'm having trouble connecting. Please try again." };
      setMessages((prev) => [...prev, assistantMsg]);
    } finally {
      setIsLoading(false);
    }
  }, []);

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
    setMessages([]);
    setError(null);
  }, []);

  const defaultMessages: Message[] = [
    {
      id: "welcome",
      role: "assistant",
      content: `Hi! I'm Aziz's portfolio assistant. I can tell you about his Agentic AI work, AIOps experience, projects, skills, certifications, and career interests.\n\nTry asking:\n- What is Aziz's Agentic AI experience?\n- What did Aziz build at Tunisie Telecom?\n- What is Karhebti?\n- Tell me about Aziz's NVIDIA AI certifications.`,
    },
  ];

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
                {isLoading ? "Thinking..." : "Local portfolio assistant"}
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

          <div className="chat-messages">
            {messages.length === 0 && !isLoading ? (
              <div className="chat-msg is-bot">{defaultMessages[0].content}</div>
            ) : null}

            {messages.map((msg) => (
              <div key={msg.id} className={msg.role === "user" ? "chat-msg is-user" : "chat-msg is-bot"}>
                {msg.content}
              </div>
            ))}

            {isLoading ? (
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
