import React, { useEffect, useRef, useState } from "react";

const SUGGESTIONS = [
  "What should I eat before a workout?",
  "Give me a high-protein vegetarian dinner",
  "How much water should I drink daily?",
  "Healthy snacks for late-night study",
];

const ChatAssistant = ({ profile }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  const send = async (text) => {
    const content = text.trim();
    if (!content || loading) return;
    const history = [...messages, { role: "user", content }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, profile }),
      });
      if (!res.ok || !res.body) {
        const message = await res.text();
        throw new Error(res.status === 503 && message ? message : "");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: reply }]);
      }
      if (!reply) throw new Error("Empty reply");
    } catch (err) {
      setMessages(history);
      setError(err.message || "The coach couldn't answer right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="step chat" aria-labelledby="chat-title">
      <div className="step__head step__head--row">
        <div>
          <p className="eyebrow">AI coach</p>
          <h2 id="chat-title" className="step__title">Ask NutriPlan Coach</h2>
          <p className="step__lead">
            {profile
              ? `Answers are tailored to your BMI of ${profile.bmi} and ${profile.goal} goal.`
              : "Ask anything about food and fitness. Complete the planner for personalised answers."}
          </p>
        </div>
        {messages.length > 0 && (
          <button type="button" className="btn btn--ghost btn--small" onClick={() => setMessages([])} disabled={loading}>
            New chat
          </button>
        )}
      </div>

      <div className="chat__log" aria-live="polite" aria-busy={loading}>
        {messages.length === 0 ? (
          <div className="chat__empty">
            <p className="empty__title">Try asking</p>
            <ul className="chat__suggestions">
              {SUGGESTIONS.map((s) => (
                <li key={s}>
                  <button type="button" className="chip" onClick={() => send(s)}>{s}</button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          messages.map((m, i) => (
            <div key={i} className={`bubble bubble--${m.role}`}>
              <span className="sr-only">{m.role === "user" ? "You:" : "Coach:"}</span>
              {m.content || <span className="typing" aria-label="Coach is typing"><i /><i /><i /></span>}
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>

      {error && <p className="field__error" role="alert">{error}</p>}

      <form
        className="chat__form"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <label htmlFor="chat-input" className="sr-only">Message</label>
        <textarea
          id="chat-input"
          rows={1}
          maxLength={2000}
          placeholder="Ask about meals, protein, workouts..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode !== 229) {
              e.preventDefault();
              send(input);
            }
          }}
        />
        <button type="submit" className="btn btn--primary" disabled={loading || !input.trim()}>
          {loading ? "Thinking..." : "Send"}
        </button>
      </form>
      <p className="field__help">The coach gives general guidance, not medical advice.</p>
    </section>
  );
};

export default ChatAssistant;
