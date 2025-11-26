// src/pages/chat/ChatListPage.tsx
import React, { useEffect, useState } from "react";
import { fetchChatSessions, type ChatSession } from "../../api/chatApi";
import ChatList from "../../components/chat/ChatList";
import ChatWindow from "../../components/chat/ChatWindow";
import { useParams, useNavigate } from "react-router-dom";

export default function ChatListPage() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [loading, setLoading] = useState(true);
  const { sessionId } = useParams(); // optional - route: /dashboard/chat/:sessionId
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      const s = await fetchChatSessions();
      if (!mounted) return;
      setSessions(s);
      setLoading(false);
      // If no sessionId in route, auto-select the first one on desktop:
      if (!sessionId && s.length > 0) {
        navigate(`/dashboard/chat/${s[0].id}`, { replace: false });
      }
    })();
    return () => { mounted = false; };
  }, []);

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-white rounded-lg overflow-hidden shadow-sm">
      {/* Left: list */}
      <div className="w-96">
        <ChatList sessions={sessions} onSelect={(id) => navigate(`/dashboard/chat/${id}`)} />
      </div>

      {/* Right: messages */}
      <div className="flex-1">
        <ChatWindow sessionId={sessionId ?? (sessions[0]?.id ?? null)} />
      </div>
    </div>
  );
}
