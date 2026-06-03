import { useEffect, useRef } from "react";
import Message from "./Message";

export default function ChatWindow({
  messages,
  question,
  setQuestion,
  handleSend,
  loading,
}) {

  const messagesEndRef = useRef(null);

  // Auto Scroll

  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages, loading]);

  // Enter Key Support

  const handleKeyDown = (e) => {

    if (e.key === "Enter") {
      handleSend();
    }

  };

  return (
    <div className="bg-[#0B1633] rounded-3xl p-6 h-[650px] flex flex-col border border-blue-900 shadow-lg">

      {/* Messages */}

      <div className="flex-1 overflow-y-auto pr-2">

        {messages.map((msg, index) => (
          <Message
            key={index}
            sender={msg.sender}
            text={msg.text}
            sources={msg.sources}
          />
        ))}

        {/* Typing Animation */}

        {loading && (

          <div className="flex items-center gap-3 mb-4">

            <div className="bg-[#111C44] px-5 py-3 rounded-2xl">

              <div className="mb-2 text-sm text-gray-400">
                🤖 NeoMed AI is analyzing records...
              </div>

              <div className="flex gap-1">

                <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"></div>

                <div
                  className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>

                <div
                  className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"
                  style={{ animationDelay: "0.4s" }}
                ></div>

              </div>

            </div>

          </div>

        )}

        <div ref={messagesEndRef} />

      </div>

      {/* Input */}

      <div className="mt-4 flex gap-3">

        <input
          type="text"
          placeholder="Ask a healthcare question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 p-4 rounded-xl bg-[#111C44] outline-none border border-blue-800"
        />

        <button
          onClick={handleSend}
          className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 rounded-xl font-semibold"
        >
          Send
        </button>

      </div>

    </div>
  );
}