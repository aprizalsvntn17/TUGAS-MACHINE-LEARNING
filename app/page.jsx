"use client";

import { useState, useRef, useEffect } from "react";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e) => {
    if (e) e.preventDefault();
    
    const trimmedInput = input.trim();
    console.log("Sending message:", trimmedInput); // Debug log
    
    if (!trimmedInput || isLoading) {
      console.log("Blocked - Input empty or loading"); // Debug log
      return;
    }

    const userMessage = { role: "user", content: trimmedInput };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.message }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: `Error: ${data.error}` },
        ]);
      }
    } catch (error) {
      console.error("Send message error:", error); // Debug log
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Gagal mengirim pesan. Silakan coba lagi." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-container">
      {/* Header */}
      <header className="chat-header">
        <h1 className="chat-title">🤖 Groq Chatbot AI</h1>
      </header>

      {/* Messages Container */}
      <div className="messages-container">
        {messages.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-content">
              <div className="empty-state-icon">💬</div>
              <h2 className="empty-state-title">Mulai Percakapan</h2>
              <p className="empty-state-subtitle">Tanyakan apa saja kepada AI!</p>
            </div>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`message-wrapper ${msg.role}`}
          >
            <div className={`message-bubble ${msg.role}`}>
              <div className="message-content">
                <span className="message-avatar">
                  {msg.role === "user" ? "👤" : "🤖"}
                </span>
                <p className="message-text">{msg.content}</p>
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="loading-wrapper">
            <div className="loading-bubble">
              <div className="loading-content">
                <span className="message-avatar">🤖</span>
                <div className="loading-dots">
                  <div className="loading-dot"></div>
                  <div className="loading-dot"></div>
                  <div className="loading-dot"></div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <div className="input-container">
        <form onSubmit={sendMessage} className="input-form">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage(e);
              }
            }}
            placeholder="Ketik pesan Anda..."
            disabled={isLoading}
            className="input-field"
            autoComplete="off"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="send-button"
            onClick={(e) => {
              e.preventDefault();
              sendMessage(e);
            }}
          >
            {isLoading ? "Mengirim..." : "Kirim"}
          </button>
        </form>
      </div>
    </div>
  );
}