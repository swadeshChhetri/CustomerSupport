export default function MessageBubble({
  message,
  sender,
  createdAt,
}: {
  message: string;
  sender: "customer" | "agent";
  createdAt: string;
}) {
  const isAgent = sender === "agent";

  return (
    <div
      className={`flex mb-4 ${
        isAgent ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-md px-4 py-2 rounded-lg shadow-sm text-sm ${
          isAgent
            ? "bg-blue-600 text-white"
            : "bg-gray-200 text-gray-800"
        }`}
      >
        <p>{message}</p>
        <p className="mt-1 text-xs opacity-70">
          {new Date(createdAt).toLocaleString()}
        </p>
      </div>
    </div>
  );
}
