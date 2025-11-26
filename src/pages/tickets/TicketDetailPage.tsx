import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  fetchTicketDetail,
  sendTicketMessage,
  type TicketDetail,
} from "../../api/ticketDetailApi";

import Badge from "../../components/ui/Badge";
import MessageBubble from "../../components/tickets/MessageBubble";
import { Send } from "lucide-react";

export default function TicketDetailPage() {
  const { ticketId } = useParams();
  const [ticket, setTicket] = useState<TicketDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [reply, setReply] = useState("");

  useEffect(() => {
    async function load() {
      if (!ticketId) return;
      setLoading(true);
      const data = await fetchTicketDetail(ticketId);
      setTicket(data);
      setLoading(false);
    }
    load();
  }, [ticketId]);

  const handleReply = async () => {
    if (!reply.trim() || !ticketId) return;

    const newMessage = await sendTicketMessage(ticketId, reply);
    setTicket((prev) =>
      prev
        ? {
            ...prev,
            messages: [...prev.messages, newMessage],
          }
        : prev
    );

    setReply("");
  };

  if (loading || !ticket)
    return <p className="text-center mt-10">Loading...</p>;

  return (
    <div>
      {/* Header */}
      <h1 className="text-2xl font-semibold mb-2">{ticket.subject}</h1>

      <div className="flex items-center gap-2 mb-4">
        <Badge
          color={
            ticket.status === "open"
              ? "green"
              : ticket.status === "pending"
              ? "yellow"
              : "gray"
          }
        >
          {ticket.status}
        </Badge>

        <Badge
          color={
            ticket.priority === "low"
              ? "green"
              : ticket.priority === "medium"
              ? "yellow"
              : "red"
          }
        >
          {ticket.priority} priority
        </Badge>

        <span className="text-sm text-gray-500 ml-3">
          Created: {new Date(ticket.createdAt).toLocaleString()}
        </span>
      </div>

      {/* Messages Section */}
      <div className="bg-white rounded-lg p-4 shadow-sm mb-4 h-[450px] overflow-y-auto border">
        {ticket.messages.map((m) => (
          <MessageBubble
            key={m.id}
            sender={m.sender}
            message={m.message}
            createdAt={m.createdAt}
          />
        ))}
      </div>

      {/* Reply Box */}
      <div className="bg-white rounded-lg p-4 shadow-sm border">
        <textarea
          className="w-full border rounded-md p-3 text-sm h-24"
          placeholder="Type your reply..."
          value={reply}
          onChange={(e) => setReply(e.target.value)}
        />

        <button
          onClick={handleReply}
          className="flex items-center gap-2 mt-3 bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition"
        >
          <Send className="w-4 h-4" /> Send Reply
        </button>
      </div>
    </div>
  );
}
