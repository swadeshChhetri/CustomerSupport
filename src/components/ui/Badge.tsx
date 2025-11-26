export default function Badge({
  color,
  children,
}: {
  color: "green" | "yellow" | "red" | "gray";
  children: React.ReactNode;
}) {
  const colors: Record<string, string> = {
    green: "bg-green-100 text-green-600",
    yellow: "bg-yellow-100 text-yellow-600",
    red: "bg-red-100 text-red-600",
    gray: "bg-gray-100 text-gray-600",
  };

  return (
    <span
      className={`px-2 py-1 text-xs rounded-md font-medium ${colors[color]}`}
    >
      {children}
    </span>
  );
}
