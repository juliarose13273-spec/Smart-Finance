import { useState } from "react";

function Chatbot() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!question.trim() || loading) return;

    const userQuestion = question.trim();

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userQuestion },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            question: userQuestion,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to get response");
      }

      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: data.answer },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: error.message },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot-container">
      <h2>🤖 Smart Finance AI Chatbot</h2>

      <p>Ask questions about your payments and budgeting.</p>

      <div className="chatbot-messages">
        {messages.length === 0 && (
          <p>
            Hello! How can I help you with your finances today?
          </p>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`chat-message ${message.sender}`}
          >
            <strong>
              {message.sender === "user" ? "You" : "AI"}:
            </strong>
            <p>{message.text}</p>
          </div>
        ))}

        {loading && <p>AI is thinking...</p>}
      </div>

      <form onSubmit={sendMessage} className="chatbot-form">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask your finance question..."
          maxLength={500}
          disabled={loading}
        />

        <button type="submit" disabled={loading || !question.trim()}>
          {loading ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}

export default Chatbot;