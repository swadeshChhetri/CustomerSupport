import ResolutionPieChart from "../../components/charts/ResolutionPieChart";

export default function ChatInsightsPage() {
  const data = [
    { name: "AI Messages", value: 640 },
    { name: "Human Messages", value: 420 },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Chat Insights</h1>

      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <ResolutionPieChart data={data} />
      </div>

      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="text-lg font-semibold mb-2">Top Escalation Reasons</h3>
        <ul className="space-y-1 text-sm text-gray-600">
          <li>• User frustration detected</li>
          <li>• Low AI confidence</li>
          <li>• Refund requests</li>
          <li>• Login issues</li>
        </ul>
      </div>
    </div>
  );
}
