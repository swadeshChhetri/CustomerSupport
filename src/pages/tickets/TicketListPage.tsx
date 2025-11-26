import { useEffect, useState } from "react";
import { fetchTickets, type Ticket } from "../../api/ticketsApi";
import Badge from "../../components/ui/Badge";
import { Search, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TicketListPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [filtered, setFiltered] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");

  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      setLoading(true);
      const data = await fetchTickets();
      setTickets(data);
      setFiltered(data);
      setLoading(false);
    }
    load();
  }, []);

  // Filtering logic
  useEffect(() => {
    let data = [...tickets];

    if (search) {
      data = data.filter((t) =>
        t.subject.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (status !== "all") {
      data = data.filter((t) => t.status === status);
    }

    if (priority !== "all") {
      data = data.filter((t) => t.priority === priority);
    }

    setFiltered(data);
  }, [search, status, priority, tickets]);

  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Tickets</h1>

      {/* Filters Section */}
      <div className="flex items-center gap-3 mb-4">

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-2 top-2 w-4 h-4 text-gray-400" />
          <input
            className="border rounded-md pl-8 pr-3 py-2 text-sm"
            placeholder="Search tickets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Status Filter */}
        <select
          className="border rounded-md py-2 px-3 text-sm"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="open">Open</option>
          <option value="pending">Pending</option>
          <option value="closed">Closed</option>
        </select>

        {/* Priority Filter */}
        <select
          className="border rounded-md py-2 px-3 text-sm"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="all">All Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-gray-500 text-sm">
              <th className="py-3 px-4">Subject</th>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Priority</th>
              <th className="py-3 px-4">Created</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="py-6 text-center text-gray-400">
                  Loading...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-6 text-center text-gray-400">
                  No tickets found
                </td>
              </tr>
            ) : (
              filtered.map((t) => (
                <tr
                  key={t.id}
                  className="border-b hover:bg-gray-50 cursor-pointer"
                  onClick={() => navigate(`/dashboard/tickets/${t.id}`)}
                >
                  <td className="py-3 px-4 text-sm">{t.subject}</td>
                  <td className="py-3 px-4 text-sm">{t.customer}</td>
                  <td className="py-3 px-4">
                    <Badge
                      color={
                        t.status === "open"
                          ? "green"
                          : t.status === "pending"
                          ? "yellow"
                          : "gray"
                      }
                    >
                      {t.status}
                    </Badge>
                  </td>
                  <td className="py-3 px-4">
                    <Badge
                      color={
                        t.priority === "low"
                          ? "green"
                          : t.priority === "medium"
                          ? "yellow"
                          : "red"
                      }
                    >
                      {t.priority}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-500">
                    {new Date(t.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
