import { useState } from "react";

import API from "./services/api";

import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import RightPanel from "./components/RightPanel";

function App() {

  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I'm NeoMed AI. How can I help you today?",
      sources: [],
    },
  ]);

  const [loading, setLoading] = useState(false);

  const handleSend = async () => {

    if (!question.trim()) return;

    const userMessage = {
      sender: "user",
      text: question,
    };

    setMessages((prev) => [
      ...prev,
      userMessage
    ]);

    setLoading(true);

    try {

      const response = await API.post(
        "/chat",
        {
          question: question,
        }
      );

      const botMessage = {
        sender: "bot",
        text: response.data.answer,
        sources: response.data.sources || [],
      };

      setMessages((prev) => [
        ...prev,
        botMessage
      ]);

    } catch (error) {

      console.error(error);

      const errorMessage = {
        sender: "bot",
        text: "Unable to connect to NeoMed API.",
        sources: [],
      };

      setMessages((prev) => [
        ...prev,
        errorMessage
      ]);
    }

    setQuestion("");
    setLoading(false);
  };

  return (

    <div className="min-h-screen bg-[#050B1F] text-white flex">

      <Sidebar />

      <div className="flex-1 p-6">

        {/* Banner */}

        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-4 mb-6 text-center shadow-lg">

          <h2 className="text-2xl font-bold">
            Intelligent Healthcare. Instant Answers.
          </h2>

        </div>

        {/* Welcome Card */}

        <div className="bg-[#0B1633]/90 backdrop-blur-md rounded-3xl p-8 mb-6 border border-blue-800 shadow-xl">

          <h1 className="text-4xl font-bold mb-3">
            Hello! I'm NeoMed AI 👋
          </h1>

          <p className="text-gray-400">
            Ask me anything about healthcare policies,
            prescriptions, lab reports and patient records.
          </p>

          <div className="flex gap-4 mt-5">

            <span className="bg-green-900 px-4 py-2 rounded-full">
              GPT-4o
            </span>

            <span className="bg-purple-900 px-4 py-2 rounded-full">
              RAG Enabled
            </span>

            <span className="bg-blue-900 px-4 py-2 rounded-full">
              Verified Sources
            </span>

          </div>

        </div>

        {/* Chat Window */}

        <ChatWindow
          messages={messages}
          question={question}
          setQuestion={setQuestion}
          handleSend={handleSend}
          loading={loading}
        />

      </div>

      <RightPanel />

    </div>
  );
}

export default App;