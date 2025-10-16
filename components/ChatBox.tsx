"use client";

import { useState } from "react";
import { useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";

export default function ChatBox() {
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: newMessages }),
    });

    const data = await res.json();
    setMessages([...newMessages, { role: "assistant", content: data.reply }]);
    setLoading(false);
  };

  return (
  <div className="w-full max-w-4xl md:max-w-3xl sm:max-w-full bg-white p-4 sm:p-2 rounded-2xl shadow-md mx-auto flex flex-col items-center">
      {/* ChatBox Header */}
      <div className="w-full flex flex-col items-center justify-center mb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-white bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-4 py-2 rounded-xl shadow-md">Scidy</span>
          <span className="flex items-center gap-1">
            <span className="inline-block w-3 h-3 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-green-600 text-sm font-semibold">Online</span>
          </span>
        </div>
        <span className="text-gray-500 text-sm mt-1">Your AI Customer Support Assistant</span>
      </div>
  <div className="h-[32rem] md:h-[28rem] sm:h-[20rem] overflow-y-auto border-b pb-4 mb-4 w-full flex flex-col items-center" id="chat-scroll-area">
        {messages.map((m, i) => (
          <div key={i} className={`mb-2 w-full flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            {m.role === "user" ? (
              <span className="inline-block px-3 py-2 rounded-lg bg-blue-500 text-white">
                {m.content}
              </span>
            ) : (
              <span className="inline-block px-3 py-2 rounded-lg bg-gray-200 max-w-full prose prose-sm">
                <ReactMarkdown>{m.content}</ReactMarkdown>
              </span>
            )}
          </div>
        ))}
        {loading && <p className="text-gray-400 text-sm">AI is thinking...</p>}
        <div ref={chatEndRef} />
      </div>

      <div className="flex gap-2 w-full justify-center">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          placeholder="Ask something..."
          className="flex-1 border rounded-lg px-3 py-2 max-w-lg"
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}
