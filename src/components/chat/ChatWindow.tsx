// src/components/chat/ChatWindow.tsx
import React, { useEffect, useRef, useState } from "react";
import type { ChatMessage } from "../../api/chatApi";
import { sendMessage, fetchMessages } from "../../api/chatApi";
// import { PaperPlane } from "lucide-react";



export default function ChatWindow({ sessionId }: { sessionId: string | null }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      if (!sessionId) return;
      setLoading(true);
      const data = await fetchMessages(sessionId);
      if (!mounted) return;
      setMessages(data);
      setLoading(false);
      setTimeout(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }), 50);
    };
    load();
    return () => { mounted = false; };
  }, [sessionId]);

  const handleSend = async () => {
    if (!sessionId || !input.trim()) return;
    const msg = await sendMessage(sessionId, input.trim());
    setMessages(prev => [...prev, msg]);
    setInput("");
    setTimeout(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }), 50);
  };

  if (!sessionId) {
    return <div className="flex items-center justify-center h-full text-gray-400">Select a chat to start</div>;
  }

  return (
    <div className="flex flex-col h-full">
      <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto">
        {loading ? (
          <div className="text-center text-sm text-gray-500">Loading messages…</div>
        ) : (
          messages.map(m => (
            <div key={m.id} className={`mb-3 flex ${m.sender === "agent" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[70%] p-3 rounded-lg ${m.sender === "agent" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-800"}`}>
                <div className="text-sm">{m.text}</div>
                <div className="text-xs opacity-70 mt-1">{new Date(m.createdAt).toLocaleString()}</div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-4 border-t flex items-center gap-3">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={1}
          className="flex-1 border rounded-md p-2 text-sm resize-none"
          placeholder="Write a reply..."
        />
        <button onClick={handleSend} className="bg-blue-600 text-white px-3 py-2 rounded-md flex items-center gap-2">
          {/* <PaperPlane className="w-4 h-4" /> Send */}
        </button>
      </div>
    </div>
  );
}
