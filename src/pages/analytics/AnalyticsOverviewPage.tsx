import { useEffect, useState } from "react";
import TicketTrendChart from "../../components/charts/TicketTrendChart";
import ResolutionPieChart from "../../components/charts/ResolutionPieChart";
import StatsCard from "../../components/ui/StatsCard";
import {
  fetchOverview,
  fetchTicketTrend,
  fetchResolutionBreakdown,
  fetchRecentActivity,
  type OverviewStats,
  type TicketTrendPoint,
  type RecentActivityItem,
} from "../../api/analyticsApi";

export default function AnalyticsOverviewPage() {
  const [overview, setOverview] = useState<OverviewStats | null>(null);
  const [trend, setTrend] = useState<TicketTrendPoint[]>([]);
  const [breakdown, setBreakdown] = useState<any[]>([]);
  const [activity, setActivity] = useState<RecentActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);

    const [ov, tr, br, ac] = await Promise.all([
      fetchOverview(),
      fetchTicketTrend(),
      fetchResolutionBreakdown(),
      fetchRecentActivity(),
    ]);

    setOverview(ov);
    setTrend(tr);
    setBreakdown(br);
    setActivity(ac);

    setLoading(false);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Analytics Overview</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Total Tickets" value={overview?.totalTickets} subtitle="All time" />
        <StatsCard title="Open Tickets" value={overview?.openTickets} subtitle="Active tickets" />
        <StatsCard title="AI Resolved" value={overview?.aiResolved} subtitle="Automation success" />
        <StatsCard title="Active Chats" value={overview?.activeChats} subtitle="Live users" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <TicketTrendChart data={trend} />
        </div>

        <ResolutionPieChart data={breakdown} />
      </div>

      {/* Activity Table */}
      <div className="mt-6 bg-white rounded-lg shadow p-4">
        <h3 className="text-md font-semibold mb-4">Recent Activity</h3>

        {activity.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No recent activity</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-600 border-b">
                <th className="py-2">Type</th>
                <th>Title</th>
                <th>User</th>
                <th>Status</th>
                <th>Time</th>
              </tr>
            </thead>

            <tbody>
              {activity.map((a) => (
                <tr key={a.id} className="border-b">
                  <td className="py-2 capitalize">{a.type}</td>
                  <td>{a.title}</td>
                  <td>{a.user ?? "-"}</td>
                  <td>{a.status ?? "-"}</td>
                  <td>{new Date(a.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
