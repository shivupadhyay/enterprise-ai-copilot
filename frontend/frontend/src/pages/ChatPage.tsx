import { useState, type FormEvent, useRef, useEffect } from "react";
import "./ChatPage.css";

const API_URL = "http://localhost:8000";

export async function* streamChatMessage(
  message: string,
  token: string,
): AsyncGenerator<string> {
  const response = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ message }),
  });

  if (!response.ok) {
    throw new Error(`Chat request failed: ${response.status}`);
  }

  if (!response.body) {
    throw new Error("Streaming is not supported");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        break;
      }

      const chunk = decoder.decode(value, {
        stream: true,
      });

      if (chunk) {
        yield chunk;
      }
    }

    const remaining = decoder.decode();

    if (remaining) {
      yield remaining;
    }
  } finally {
    reader.releaseLock();
  }
}

interface ChatPageProps {
  token: string;
}

interface Message {
  role: "user" | "assistant";
  content: string;
}

const ChatPage = ({ token }: ChatPageProps) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!message.trim() || loading) {
      return;
    }

    const userMessage = message.trim();

    // Add user message and an empty AI message.
    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
      { role: "assistant", content: "" },
    ]);

    setMessage("");
    setError("");
    setLoading(true);

    try {
      for await (const chunk of streamChatMessage(userMessage, token)) {
        setMessages((prev) => {
          const updated = [...prev];

          const lastIndex = updated.length - 1;

          updated[lastIndex] = {
            ...updated[lastIndex],
            content: updated[lastIndex].content + chunk,
          };

          return updated;
        });
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to stream response",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-page">
      <div className="chat-header">
        <h1>AI Operations Copilot</h1>
        <p>Ask questions about your enterprise operations.</p>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="chat-welcome">
            <h2>How can I help you today?</h2>
            <p>Ask your AI Copilot a question.</p>
          </div>
        ) : (
          <div className="message-list">
            {messages.map((item, index) => (
              <div key={index} className={`chat-bubble ${item.role}`}>
                <strong>{item.role === "user" ? "You" : "Bholenath AI"}</strong>

                <p>
                  {item.content ||
                    (loading && item.role === "assistant"
                      ? "AI Copilot is responding..."
                      : "")}
                </p>
              </div>
            ))}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {error && (
        <p role="alert" className="chat-error">
          {error}
        </p>
      )}

      <form className="chat-input-container" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Ask your AI Copilot..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button type="submit" disabled={loading || !message.trim()}>
          {loading ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
};

export default ChatPage;
